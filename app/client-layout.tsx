"use client";

import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";

const AUTH_ROUTES = ["/signin", "/signup", "/reset-password"];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isSubAdminPage = pathname.startsWith("/admin/") && pathname !== "/admin";
  const isAuthPage = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#1565C0] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>
      {!isSubAdminPage && !isAuthPage && <Header />}
      <div id="main-content" tabIndex={-1} className="focus:outline-none">
        {children}
      </div>
      {!pathname.startsWith("/admin") && <Footer />}
    </MotionConfig>
  );
}
