import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { AIChat } from "@/components/ai-chat";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HYDROMARKET - AI Procurement Assistant",
  description: "AI-powered hydraulic equipment procurement management platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Sidebar />
        <div className="ml-64 min-h-screen bg-gray-50/50">
          <Header />
          <main className="p-6">{children}</main>
        </div>
        <AIChat />
      </body>
    </html>
  );
}
