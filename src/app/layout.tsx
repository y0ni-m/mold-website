import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Florida Mold Remediation | Professional Mold Removal Services",
  description: "Expert mold remediation services in Florida. Fast, reliable, and certified mold removal for homes and businesses. Free inspections available. Call now!",
  keywords: "mold remediation, mold removal, Florida, mold inspection, mold testing, water damage, humidity control",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <script src="https://crm.llgai.app/chatbot-widget.js" data-widget-id="ff49213b-2c68-4994-ad8c-ae0b114f0a3e" async></script>
      </body>
    </html>
  );
}
