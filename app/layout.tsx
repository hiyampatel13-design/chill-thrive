import "./css/style.css";
import { Inter, Poppins } from "next/font/google";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} bg-gray-50 text-gray-900`}>
        <Header /> {/* Only here */}
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
