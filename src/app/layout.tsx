import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mrittick Deb — Software Testing Engineer & Full Stack Developer",
  description:
    "Portfolio of Mrittick Deb — Software Testing Engineer at Econship Tech Private Limited. Full Stack Developer, AI/ML & RAG Engineer, and React Native/Flutter Developer building scalable end-to-end products.",
  keywords: [
    "Mrittick Deb",
    "Software Testing Engineer",
    "Econship",
    "Full Stack Developer",
    "AI/ML Engineer",
    "Playwright",
    "React Native",
    "Flutter Developer",
    "React",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Mrittick Deb" }],
  openGraph: {
    title: "Mrittick Deb — Software Testing Engineer & Full Stack Developer",
    description:
      "Software Testing Engineer @ Econship building AI-driven automation, full-stack platforms, and intelligent AI systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
