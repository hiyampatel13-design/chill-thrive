"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar() {
  const pathname = usePathname(); // This lets us know which page we are on

  const navItems = [
    { name: "Dashboard", href: "/admin/dashboard" },
    { name: "Services", href: "/admin/services" },
    { name: "Combos", href: "/admin/combos" },
    { name: "Bookings", href: "/admin/bookings" }, // The page we made earlier
    { name: "Content", href: "/admin/content" },
    { name: "Gallery", href: "/admin/gallery" },
  ];

  return (
    <div className="w-64 min-h-screen bg-white border-r border-gray-200 p-6 flex flex-col">
      {/* Logo Area */}
      <h2 className="text-xl font-bold text-blue-900 mb-10">Chill Thrive Admin</h2>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-600" // Active Style (Blue)
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900" // Inactive Style (Gray)
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout at Bottom */}
      <div className="mt-auto">
         <Link 
           href="/admin" 
           className="block px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg"
         >
           Logout
         </Link>
      </div>
    </div>
  );
}