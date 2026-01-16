"use client"; // Required for the useEffect/AOS animations

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./css/style.css";
import "./css/hero.css"; // Moved from (default)
import { Inter } from "next/font/google";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    AOS.init({
      once: true,
      disable: "phone",
      duration: 700,
      easing: "ease-out-cubic",
    });
  }, []); // Added [] so it only runs once

  return (
    <html lang="en">
      <body className={`${inter.variable} font-inter antialiased bg-gray-50 text-gray-900`}>
        <div className="flex flex-col min-h-screen overflow-hidden supports-[overflow:clip]:overflow-clip">
          <Header />
          <main className="grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}