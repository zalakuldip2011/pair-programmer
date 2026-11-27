import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pair Programmer",
  description: "Collaborative coding and interview practice, together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
      {/* <meta http-equiv="Content-Security-Policy" content="upgrade-insecure-requests"> */}
      {/* </meta> */}
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          themes={["light", "dark", "midnight", "oled"]}
          value={{
            light: "light",
            dark: "dark",
            midnight: "midnight",
            oled: "oled",
          }}
          enableSystem
          disableTransitionOnChange
        >
        {children}
        <Toaster position="top-center"/>
        </ThemeProvider>
      </body>
    </html>
  );
}
