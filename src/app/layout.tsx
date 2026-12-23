
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://parnil.com.np";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Pranil Basnet",
      url: siteUrl,
      image: `${siteUrl}/profile.png`,
      jobTitle: "Full-Stack Flutter Developer",
      description:
        "Developer from Nepal specializing in Flutter, full-stack development, backend engineering, and AI/ML.",
      sameAs: [
        "https://github.com/Pranyl1basnyat/",
        "https://www.linkedin.com/in/pranil-basnet-668b7942a",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Pranil Basnet Portfolio",
      url: siteUrl,
      description:
        "Personal portfolio of Pranil Basnet, a full-stack developer from Nepal.",
      inLanguage: "en",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Pranil Basnet | Full-Stack Developer & AI/ML Enthusiast",
    template: "%s | Pranil Basnet",
  },

  description:
    "Pranil Basnet is a developer from Nepal specializing in Flutter, full-stack development, backend engineering, and AI/ML.",

  applicationName: "Pranil Basnet Portfolio",

  keywords: [
    "Pranil Basnet",
    "Flutter Developer Nepal",
    "Full Stack Developer Nepal",
    "Backend Developer Nepal",
    "AI ML Developer",
    "Software Engineer Nepal",
    "Flutter Full Stack Developer",
    "Next.js Developer Nepal",
  ],

  authors: [{ name: "Pranil Basnet", url: siteUrl }],
  creator: "Pranil Basnet",
  publisher: "Pranil Basnet",

  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Pranil Basnet Portfolio",
    title: "Pranil Basnet | Full-Stack Developer & AI/ML Enthusiast",
    description:
      "Explore my portfolio featuring Flutter applications, backend systems, full-stack development, and AI/ML projects.",
    images: [
      {
        url: "/profile.png",
        alt: "Pranil Basnet - Developer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Pranil Basnet | Full-Stack Developer & AI/ML Enthusiast",
    description:
      "Full-stack development, Flutter, backend engineering, and AI/ML projects.",
    images: ["/profile.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#090b11" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}

