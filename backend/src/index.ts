import http from "http";
import app from "./http/server";
import dotenv from "dotenv";
import { setupWebSocket } from "./ws/socket";
import { prisma } from "./db/prisma";

dotenv.config();
const PORT = Number(process.env.PORT ?? 8080);
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65_535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
}
const server = http.createServer(app);

const webSocketService = setupWebSocket(server);

server.listen(PORT,()=>{
    console.log(`Server running on PORT ${PORT}`);
});

let shuttingDown = false;
async function shutdown(signal: NodeJS.Signals): Promise<void> {
    if (shuttingDown) return;
    shuttingDown = true;
    console.info(`Received ${signal}; saving collaborative sessions before shutdown.`);
    try {
        await webSocketService.close();
        await new Promise<void>((resolve, reject) => {
            server.close((error) => (error ? reject(error) : resolve()));
        });
        await prisma.$disconnect();
    } catch (error) {
        console.error("Graceful server shutdown failed:", error);
        process.exitCode = 1;
    }
}

process.once("SIGINT", () => void shutdown("SIGINT"));
process.once("SIGTERM", () => void shutdown("SIGTERM"));
