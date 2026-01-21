"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/ui/header";
import Footer from "@/components/ui/footer";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isSubAdminPage = pathname.startsWith("/admin/") && pathname !== "/admin";

  return (
    <>
      {!isSubAdminPage && <Header />}
      <main>{children}</main>
      {!pathname.startsWith("/admin") && <Footer />}
    </>
  );
}
