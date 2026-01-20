"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === "/admin";

  useEffect(() => {
    setMounted(true);
    // Only show sidebar if the authorization cookie is present
    if (document.cookie.includes('isAdmin=true')) {
      setIsAuthorized(true);
    } else if (!isLoginPage) {
      router.push('/admin'); 
    }
  }, [pathname, router, isLoginPage]);

  if (!mounted) return null;

  // KEY FIX: Only show sidebar if it's NOT the login page AND authorized
  const showSidebar = !isLoginPage && isAuthorized;

  return (
    <div className="flex min-h-screen bg-slate-50 text-black">
      {showSidebar && (
        <aside className="w-64 bg-[#0f172a] text-white flex flex-col p-6 shadow-2xl fixed h-full z-20">
          <h2 className="text-xl font-bold text-blue-400 mb-10 italic">Admin Control</h2>
          <nav className="flex flex-col gap-2 flex-1">
            <NavLink href="/admin/bookings" icon="📅" name="Bookings" active={pathname === "/admin/bookings"} />
            <SidebarLink href="/admin/services" icon="❄️" label="Services" active={pathname === "/admin/services"} />
            <SidebarLink href="/admin/gallery" icon="🖼️" label="Gallery" active={pathname === "/admin/gallery"} />
            <SidebarLink href="/admin/testimonials" icon="💬" label="Testimonials" active={pathname === "/admin/testimonials"} />
          </nav>
          <button 
            onClick={() => {
              document.cookie = "isAdmin=false; path=/; max-age=0";
              window.location.href = "/admin"; 
            }}
            className="mt-auto block px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500 hover:text-white transition-all text-left rounded-lg"
          >
            Logout System
          </button>
        </aside>
      )}

      <main className={`flex-1 ${showSidebar ? "ml-64 p-8" : "flex items-center justify-center w-full"}`}>
        <div className={showSidebar ? "bg-white rounded-3xl shadow-sm border p-8 min-h-[85vh]" : "w-full flex justify-center"}>
          {children}
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ href, icon, label, active }: { href: string; icon: string; label: string, active: boolean }) {
  return (
    <Link href={href} className={`flex items-center gap-4 p-4 rounded-2xl transition-all font-bold ${active ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}>
      <span className="text-xl">{icon}</span> {label}
    </Link>
  );
}

function NavLink({ href, icon, name, active }: { href: string; icon: string; name: string; active: boolean }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${active ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-gray-800"}`}>
      <span>{icon}</span> {name}
    </Link>
  );
}