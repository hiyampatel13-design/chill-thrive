import "./css/style.css";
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
  return (
    <html lang="en">
      <body className={`${inter.variable} bg-gray-50 text-gray-900`}>
<<<<<<< HEAD
        <Header /> {/* Only here */}
=======
        <Header />
>>>>>>> richa-changes
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
