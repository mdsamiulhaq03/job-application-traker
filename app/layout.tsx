import type { Metadata } from "next";
import { HeroHeader as Navbar } from "../components/Navbar";
import { Geist, Geist_Mono } from "next/font/google";
import Background from "../components/Background";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Job Tracker",
  description: "Job Tracker - Track your job applications",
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
      <body>
        <Navbar />
        <main className="relative min-h-screen overflow-hidden bg-black isolate">
          <Background />
          {children}
        </main>
      </body>
    </html>
  );
}
