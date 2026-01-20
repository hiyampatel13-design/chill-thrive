"use client";
import "./css/style.css";
import { Inter, Poppins } from "next/font/google";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-poppins" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // 1. Show Navbar on Home and ONLY the main Login page (/admin)
  // 2. Hide it for any sub-admin pages like /admin/bookings
  const isSubAdminPage = pathname.startsWith("/admin/") && pathname !== "/admin";
  const isLoginPage = pathname === "/admin";

  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} bg-gray-50 text-gray-900`}>
        {/* Navbar stays for Home and Login (/admin) */}
        {!isSubAdminPage && <Header />}
        
        <main>{children}</main>
        
        {/* Footer ONLY shows on non-admin pages */}
        {(!pathname.startsWith("/admin")) && <Footer />}
      </body>
    </html>
  );
}