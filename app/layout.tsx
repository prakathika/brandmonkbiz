import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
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
      className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-black" suppressHydrationWarning>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

