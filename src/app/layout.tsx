import type { Metadata } from "next";
import "./globals.css";
import { VenturesProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: {
    default: "Red Jewels Ventures Pvt. Ltd. | Football Academies & Constructions — Kottayam",
    template: "%s | Red Jewels Ventures Pvt. Ltd.",
  },
  description:
    "Red Jewels Ventures Pvt. Ltd. (Manganam, Kottayam, Kerala) — Home to Red Jewels Men's Football Academy, Women's Football Academy (RFA Kottayam), and Red Jewels Constructions.",
  keywords: [
    "Red Jewels Ventures",
    "Red Jewels Football Academy Kottayam",
    "Red Jewels Women's Football Academy",
    "RFA Kottayam",
    "Red Jewels Constructions Kottayam",
    "Manganam Kottayam",
    "Kerala Football Academy",
  ],
  openGraph: {
    title: "Red Jewels Ventures Pvt. Ltd. — We Shape The Future",
    description:
      "Men's Football Academy, Women's Football Academy (RFA Kottayam), and Civil & Sports Turf Constructions in Kottayam, Kerala.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,600;6..96,700&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f5efe4] text-zinc-900 antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        <VenturesProvider>{children}</VenturesProvider>
      </body>
    </html>
  );
}
