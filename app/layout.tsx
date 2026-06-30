import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

import PageTransition from "@/components/PageTransition";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "BrandMonk Group | Building India's Most Purposeful Brands",
  description: "BrandMonk Group is a Coimbatore-based multi-industry brand house operating across hospitality consulting, digital marketing, interior design, pet care, and education. Founded by Arunkumar Brandmonk — building brands that last, scale, and matter.",
  openGraph: {
    title: "BrandMonk — Where Purposeful Brands Are Built",
    description: "From hospitality consulting to AI-powered marketing, interior design to pet care — BrandMonk Group is South India's most diversified brand-building organization. Meet the team that makes brands matter.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black" suppressHydrationWarning>
        <LenisProvider>
          <PageTransition>{children}</PageTransition>
        </LenisProvider>
      </body>
    </html>
  );
}

