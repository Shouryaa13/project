import type { Metadata } from "next";
import { Inter } from "next/font/google";
import FlowbiteInit from "@/components/FlowbiteInit";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TopBar from "@/components/TopBar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Comptech Compressors – World Class Air Compressors",
  description:
    "Comptech Equipments Limited designs and manufactures energy efficient air compressors, oil-free compressors, and screw compressors in India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-gray-900 antialiased">
        <TopBar />
        <Navbar />
        <main className="pt-[72px]">{children}</main>
        <Footer />
        <FlowbiteInit />
      </body>
    </html>
  );
}
