import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; 

export const metadata: Metadata = {
  title: "Kaleem & Sons | Sportswear Brand",
  description:
    "Premium quality sportswear — gymwear, casualwear, and accessories by Kaleem & Sons.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#f5f0e6] text-gray-900">
        {/* 🧭 Navbar */}
        <Navbar />

        {/* 🌿 Main Content */}
        <main className="min-h-screen">{children}</main>

        {/* 🦶 Footer */}
        <Footer />
      </body>
    </html>
  );
}
