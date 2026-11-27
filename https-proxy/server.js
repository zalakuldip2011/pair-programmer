const fs = require("fs");
const path = require("path");
const https = require("https");
const httpProxy = require("http-proxy");
const selfsigned = require("selfsigned");

const port = Number(process.env.HTTPS_PORT || 3443);
const host = process.env.LAN_HOST || "10.103.46.190";
const certificateDirectory = path.join(__dirname, "certificates");
const certificatePath = path.join(certificateDirectory, "server.crt");
const keyPath = path.join(certificateDirectory, "server.key");

if (!fs.existsSync(certificateDirectory)) {
  fs.mkdirSync(certificateDirectory, { recursive: true });
}

if (!fs.existsSync(certificatePath) || !fs.existsSync(keyPath)) {
  const attributes = [{ name: "commonName", value: host }];
  const certificate = selfsigned.generate(attributes, {
    days: 365,
    keySize: 2048,
    extensions: [
      {
        name: "subjectAltName",
        altNames: [
          { type: 7, ip: host },
          { type: 2, value: "localhost" },
        ],
      },
    ],
  });
  fs.writeFileSync(certificatePath, certificate.cert);
  fs.writeFileSync(keyPath, certificate.private);
}

const proxy = httpProxy.createProxyServer({});
proxy.on("error", (error, request, response) => {
  console.error(error.message);
  if (response && !response.headersSent) {
    response.writeHead(502, { "Content-Type": "text/plain" });
  }
  response?.end("Proxy target unavailable");
});

const server = https.createServer(
  {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certificatePath),
  },
  (request, response) => {
    const target =
      request.url.startsWith("/api/") || request.url.startsWith("/livekit/")
        ? "http://127.0.0.1:8080"
        : "http://127.0.0.1:3000";
    proxy.web(request, response, { target, changeOrigin: true });
  }
);

server.on("upgrade", (request, socket, head) => {
  const target = request.url.startsWith("/yjs-")
    ? "ws://127.0.0.1:8080"
    : "ws://127.0.0.1:3000";
  proxy.ws(request, socket, head, { target, changeOrigin: true });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`HTTPS proxy running at https://${host}:${port}`);
  console.log(`Certificate: ${certificatePath}`);
});
