import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Sora } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Ranjit Singh - Backend & Full Stack Developer",
  description: "Backend-focused Software Engineer with 4+ years of experience building scalable REST APIs, e-commerce systems, and production-grade applications using NestJS, Node.js, MySQL, React.js, and AWS.",
  keywords: ["Backend Developer", "Full Stack", "NestJS", "Node.js", "React", "Software Engineer"],
  authors: [{ name: "Ranjit Singh" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ranjitsingh.dev",
    title: "Ranjit Singh - Backend & Full Stack Developer",
    description: "Backend Developer with 4+ years of experience",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
