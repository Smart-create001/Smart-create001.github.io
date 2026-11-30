import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { LanguageProvider, LanguageText } from '@/components/layout/LanguageProvider';
import "./globals.css";
import "./full-version.css";

const geistSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL('https://smart-tech-engineering-lab.forager-chimp-0fforo.chatgpt.site'),
  title: {
    default: "SMART_TECH — Personal Engineering Lab",
    template: "%s — SMART_TECH"
  },
  description: "Smart's personal engineering platform — building toward Agri-Robotics through real projects, experiments, and evidence.",
  openGraph: {
    title: "SMART_TECH — Personal Engineering Lab",
    description: "Building toward Agri-Robotics through real projects, experiments and evidence.",
    type: 'website',
    images: [{ url: 'https://smart-tech-engineering-lab.forager-chimp-0fforo.chatgpt.site/og.png', width: 1200, height: 630, alt: 'SMART_TECH — Personal Engineering Lab' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: "SMART_TECH — Personal Engineering Lab",
    description: "Building toward Agri-Robotics through real projects, experiments and evidence.",
    images: ['https://smart-tech-engineering-lab.forager-chimp-0fforo.chatgpt.site/og.png']
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          <a className="skip-link" href="#main-content"><LanguageText en="Skip to content" th="ข้ามไปยังเนื้อหา" /></a>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
