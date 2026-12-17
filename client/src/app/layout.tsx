import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "../components/ClientLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TrustCheck | Advanced Cyber Intelligence Platform",
  description: "Real-time domain analysis, phishing detection, and scam prevention. Secured by a behavioral neural engine and global threat intelligence.",
  keywords: ["cyber security", "phishing detection", "url scanner", "scam database", "trust intelligence"],
  authors: [{ name: "TrustCheck Systems" }],
  openGraph: {
    title: "TrustCheck | Securing the Digital Frontier",
    description: "Enterprise-grade URL interrogation and threat intelligence.",
    url: "https://trustcheck.ai",
    siteName: "TrustCheck",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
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
      <body className={`${inter.className} bg-background text-foreground scroll-smooth overflow-x-hidden`}>
        {/* Aesthetic Background Layers */}
        <div className="bg-mesh" />
        <div className="bg-glow-1" />
        <div className="bg-glow-2" />

        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
