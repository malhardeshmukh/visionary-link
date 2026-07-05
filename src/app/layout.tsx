import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "./globals.css";
import { AppShell } from "@astryxdesign/core/AppShell";
import ClientThemeProvider from "@/components/ClientThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Visolink | E-commerce Consultancy & 3PL Logistics",
  description: "High-performance logistics, 3PL, warehousing, and e-commerce consultancy services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      data-theme="dark"
    >
      <body className="min-h-full flex flex-col bg-canvas">
        <ClientThemeProvider>
          <AppShell
            topNav={<Header />}
            height="auto"
            contentPadding={0}
            style={{ backgroundColor: "#000000" }}
          >
            <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
              <div style={{ flex: 1 }}>
                {children}
              </div>
              <Footer />
            </div>
          </AppShell>
        </ClientThemeProvider>
      </body>
    </html>
  );
}
