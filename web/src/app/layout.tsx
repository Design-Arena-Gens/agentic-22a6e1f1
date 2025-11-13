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
  title: "Cat on Hill",
  description:
    "A moonlit vignette of a curious cat keeping watch from a starlit hillside.",
  openGraph: {
    title: "Cat on Hill",
    description:
      "A moonlit vignette of a curious cat keeping watch from a starlit hillside.",
    url: "https://agentic-22a6e1f1.vercel.app",
    type: "website",
    images: [
      {
        url: "https://agentic-22a6e1f1.vercel.app/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Silhouette of a cat on a moonlit hill",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cat on Hill",
    description:
      "A moonlit vignette of a curious cat keeping watch from a starlit hillside.",
    images: ["https://agentic-22a6e1f1.vercel.app/og-image.svg"],
  },
  metadataBase: new URL("https://agentic-22a6e1f1.vercel.app"),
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
      </body>
    </html>
  );
}
