import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suraj Kumar — AIML Student & Developer",
  description:
    "Personal portfolio of Suraj Kumar, a 2nd-year B.Tech AIML student building practical AI assistants, web applications, and Python utilities.",
  authors: [{ name: "Suraj Kumar" }],
  openGraph: {
    title: "Suraj Kumar — AIML Student & Developer",
    description:
      "2nd-year B.Tech AIML student building practical AI assistants, web apps, and Python utilities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] antialiased">
        {children}
      </body>
    </html>
  );
}
