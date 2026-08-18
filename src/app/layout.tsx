import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pranil Basnet | Full-Stack Flutter Developer & AI/ML Enthusiast",
  icons: {
    icon: "/favicon.svg",
  },
  description:
    "Pranil Basnet is a full-stack Flutter developer and AI/ML enthusiast building complete applications with Flutter, backend technologies, databases, and intelligent systems.",
  keywords: [
    "Pranil Basnet",
    "Flutter Developer",
    "Full-Stack Developer",
    "Backend Developer",
    "AI/ML",
    "Mobile Development",
    "Nepal Developer",
  ],
  authors: [{ name: "Pranil Basnet" }],
  creator: "Pranil Basnet",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pranilbasnet.dev",
    siteName: "Pranil Basnet",
    title: "Pranil Basnet | Full-Stack Flutter Developer & AI/ML Enthusiast",
    description:
      "I build scalable applications across mobile, web, backend, and intelligent systems—turning ideas into practical, production-ready products.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pranil Basnet | Full-Stack Flutter Developer & AI/ML Enthusiast",
    description:
      "I build scalable applications across mobile, web, backend, and intelligent systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://pranilbasnet.dev",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#090b11" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}