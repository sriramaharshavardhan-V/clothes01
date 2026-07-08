import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ShowroomProvider } from "@/components/ShowroomContext";
import { ToastProvider } from "@/components/Toast";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AURA - Digital Showroom Management System",
  description: "Experience physical offline shopping digitally. Discover luxury fashion faster.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100">
        <ShowroomProvider>
          <ToastProvider>
            <ScrollProgress />
            <CursorGlow />
            {children}
          </ToastProvider>
        </ShowroomProvider>
      </body>
    </html>
  );
}

