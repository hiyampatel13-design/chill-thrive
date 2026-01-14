"use client";

import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/admin-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  // Check if the current page is EXACTLY "/admin" (The Login Page)
  const isLoginPage = pathname === "/admin";

  // 1. If it's the Login Page -> Show ONLY the content (No Sidebar)
  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        {children}
      </div>
    );
  }

  // 2. If it's the Dashboard (or any other admin page) -> Show Sidebar + Content
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* The Sidebar (Fixed on the left) */}
      <AdminSidebar />

      {/* The Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}