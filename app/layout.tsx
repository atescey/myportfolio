import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ceyda Ateşoğlu | Software Engineer & Computer Engineering Student",
  description: "Portfolio of Ceyda Ateşoğlu: full-stack web platforms, cross-platform mobile apps and computer vision projects.",
  openGraph: {
    title: "Ceyda Ateşoğlu | Software Engineer",
    description: "Full-stack, mobile and computer vision projects.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0B0A10", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-primary selection:text-on-primary">{children}</body>
    </html>
  );
}
