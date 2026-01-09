// app/layout.js
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import RoleBasedNavbar from "@/components/RoleBasedNavbar";
import RoleBasedFooter from "@/components/RoleBasedFooter";
import AppLayoutClient from "@/components/AppLayoutClient";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Professional Anti Bird & Balcony Safety Solutions | Reddy Anti Bird Solutions",
  description:
    "Expert anti-bird nets, balcony safety nets, invisible grills, and ceiling cloth hangers for homes and buildings. Safe, hygienic, and modern balcony solutions for apartments, villas, and commercial spaces. UV-protected, weather-resistant materials with professional installation.",
  keywords: [
    "anti bird nets",
    "balcony safety nets",
    "invisible grills",
    "ceiling cloth hangers",
    "bird control solutions",
    "pigeon nets",
    "balcony protection",
    "child safety nets",
    "apartment safety solutions",
    "commercial bird netting"
  ],
  authors: [{ name: "Reddy Anti Bird Solutions" }],
  openGraph: {
    title: "Professional Anti Bird & Balcony Safety Solutions",
    description: "Safe, hygienic, and modern balcony solutions for apartments, villas, and commercial spaces.",
    type: "website",
    locale: "en_US",
    siteName: "Reddy Anti Bird Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Professional Anti Bird & Balcony Safety Solutions",
    description: "Safe, hygienic, and modern balcony solutions for homes and buildings.",
  },
  icons: {
    icon: "../../public/logo_c.png",
    shortcut: "../../public/logo_c.png",
    apple: "../../public/logo_c.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}
      >
        <Toaster />
        {/* Client-side layout logic */}
        <AppLayoutClient>{children}</AppLayoutClient>

        {/* Floating buttons stay globally */}

      </body>
    </html>
  );
}
