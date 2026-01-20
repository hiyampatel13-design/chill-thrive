"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    revenue: 0,
    nextServiceDate: "No bookings",
    nextServiceTime: "",
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Verifies the security cookie set during login
    if (!document.cookie.includes('isAdmin=true')) {
      router.push('/admin/login');
      return;
    }
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    // 1. Get Services for Revenue
    const { data: services } = await supabase.from("services").select("title, price");
    const priceMap: Record<string, number> = {};
    services?.forEach((s) => { priceMap[s.title] = s.price; });

    // 2. Get All Bookings
    const { data: bookings } = await supabase
      .from("bookings")
      .select("*")
      .order("booking_date", { ascending: true });

    if (bookings) {
      const totalRevenue = bookings.reduce((sum, b) => {
        if (b.status?.toLowerCase() === 'cancelled') return sum;
        return sum + (priceMap[b.service_name] || 0);
      }, 0);

      setStats({
        totalBookings: bookings.length,
        revenue: totalRevenue,
        nextServiceDate: bookings[0]?.booking_date || "No bookings",
        nextServiceTime: bookings[0]?.time_slot || "",
      });
      setRecentBookings(bookings.slice(0, 5));
    }
    setLoading(false);
  };

  if (loading) return <div className="p-10 text-center text-blue-600 font-bold">Loading Chill Thrive Dashboard...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm">Total Bookings</p>
          <p className="text-4xl font-bold">{stats.totalBookings}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm">Estimated Revenue</p>
          <p className="text-4xl font-bold text-green-600">₹{stats.revenue.toLocaleString()}</p>
        </div>
      </div>
      {/* Bookings Table rendering follows... */}
    </div>
  );
}