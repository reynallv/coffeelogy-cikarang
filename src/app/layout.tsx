import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "coffeelogy. — Specialty Coffee & Manual Brew Bar | Jababeka 2 Cikarang",
  description:
    "Coffeelogy Cikarang di Ruko Boulevard Jababeka 2, Jl. Niaga Raya. Specialty coffee, manual brew V60, espresso bar, dan biji kopi pilihan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="no-scrollbar">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-oat text-roast antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
