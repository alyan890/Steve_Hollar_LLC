import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import Analytics from "@/components/Analytics";
import { SITE } from "@/lib/site";

const anton = localFont({
  src: "../public/fonts/Anton-Regular.woff2",
  variable: "--font-anton",
  weight: "400",
  display: "swap",
});

const workSans = localFont({
  src: "../public/fonts/WorkSans-Variable.woff2",
  variable: "--font-work-sans",
  display: "swap",
});

const jetbrains = localFont({
  src: "../public/fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains",
  display: "swap",
});

const TITLE = "Concrete Contractor in Orlando & Apopka, FL | Steve Hollar Concrete LLC";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: TITLE,
    template: "%s | Steve Hollar Concrete LLC",
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: SITE.description,
    url: "/",
    images: [
      {
        url: "/work/og-new-concrete-driveway.jpg",
        width: 1200,
        height: 630,
        alt: "New concrete driveway by Steve Hollar Concrete LLC",
      },
    ],
    type: "website",
    locale: "en_US",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE.description,
    images: ["/work/og-new-concrete-driveway.jpg"],
  },
  // Google Search Console ownership (HTML tag method). Keep this, or verification is lost.
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "nzWkNMhnKX9rfkItS8GG05dxxqyTY3cQpKSbAYeUjWU",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${anton.variable} ${workSans.variable} ${jetbrains.variable} antialiased`}
      >
        <LocalBusinessSchema />
        <Analytics />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
