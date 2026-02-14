import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Illusion Tricking | Tricking Club in Levin, NZ",
    template: "%s | Illusion Tricking",
  },
  description:
    "Illusion Tricking is a tricking club based in Levin, New Zealand. Learn kicks, flips, and flow with our experienced instructors.",
  openGraph: {
    title: "Illusion Tricking | Tricking Club in Levin, NZ",
    description:
      "Illusion Tricking is a tricking club based in Levin, New Zealand. Learn kicks, flips, and flow with our experienced instructors.",
    type: "website",
    locale: "en_NZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
