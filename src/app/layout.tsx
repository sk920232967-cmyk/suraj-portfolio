import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suraj Kumar — Aspiring AI Engineer & Creative Developer",
  description:
    "Personal portfolio of Suraj Kumar — B.Tech AI & ML student, aspiring AI Engineer, and creative web developer building intelligent applications and modern web experiences.",
  keywords: [
    "Suraj Kumar",
    "AI Engineer",
    "B.Tech AIML",
    "Creative Developer",
    "Portfolio",
    "Python",
    "TypeScript",
    "Next.js",
    "Google Gemini",
  ],
  authors: [{ name: "Suraj Kumar" }],
  openGraph: {
    title: "Suraj Kumar — Aspiring AI Engineer & Creative Developer",
    description:
      "Building modern web experiences, intelligent applications, and AI-powered solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-white text-[#111111] antialiased">
        {children}
      </body>
    </html>
  );
}
