"use client";
<<<<<<< HEAD
<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

// Initialize Supabase (Use your environment variables)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
=======
import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";
>>>>>>> richa-changes

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    revenue: 0,
    nextServiceDate: "No bookings",
    nextServiceTime: "",
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);

    // 1. Get Services (for Revenue Calculation)
    const { data: services } = await supabase.from("services").select("title, price");
    const priceMap: Record<string, number> = {};
    services?.forEach((s) => {
      priceMap[s.title] = s.price;
    });

    // 2. Get ALL Bookings (Ordered by Date)
    const { data: bookings } = await supabase
      .from("bookings")
      .select("*")
      .order("booking_date", { ascending: true }) 
      .order("time_slot", { ascending: true });

    if (bookings) {
      // --- A. CALCULATE TOTALS ---
      const total = bookings.length;

      const totalRevenue = bookings.reduce((sum, b) => {
        const status = b.status ? b.status.toLowerCase() : "";
        // Only exclude if explicitly cancelled
        if (status === 'cancelled' || status === 'cancel') return sum;
        
        const price = priceMap[b.service_name] || 0;
        return sum + price;
      }, 0);


      // --- B. FILTER FOR "UPCOMING" LIST ---
      // Logic: Hide anything that is "done", "completed", or "cancelled"
      const activeBookings = bookings.filter((b) => {
        const status = b.status ? b.status.toLowerCase() : "pending";
        
        return (
          status !== 'done' && 
          status !== 'completed' && 
          status !== 'cancelled' &&
          status !== 'cancel'
        );
      });

      // --- C. DETERMINE NEXT SERVICE ---
      let nextDate = "No upcoming bookings";
      let nextTime = "";
      
      if (activeBookings.length > 0) {
        nextDate = activeBookings[0].booking_date; 
        nextTime = activeBookings[0].time_slot;
      }

      setStats({
        totalBookings: total,
        revenue: totalRevenue,
        nextServiceDate: nextDate,
        nextServiceTime: nextTime,
      });

      // --- D. SET TABLE DATA (Top 5 Active Only) ---
      setRecentBookings(activeBookings.slice(0, 5));
    }

    setLoading(false);
  };

  const handleCancel = async (id: number) => {
    if(!confirm("Are you sure you want to cancel this booking?")) return;
    
    // Deleting the booking
    const { error } = await supabase.from("bookings").delete().eq("id", id);
    
    if (!error) fetchDashboardData(); 
  };

  if (loading) return <div className="p-10 text-blue-600 font-bold">Loading Dashboard...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Dashboard</h1>
      <p className="text-gray-500 mb-8">Overview of your business</p>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Total Bookings */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <p className="text-gray-500 text-sm font-medium mb-1">Total Bookings</p>
          <p className="text-4xl font-bold text-gray-800">{stats.totalBookings}</p>
        </div>

        {/* Revenue */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <p className="text-gray-500 text-sm font-medium mb-1">Estimated Revenue</p>
          <p className="text-4xl font-bold text-green-600">₹{stats.revenue.toLocaleString()}</p>
        </div>

        {/* Next Service */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <p className="text-gray-500 text-sm font-medium mb-2">Next Service</p>
          {stats.nextServiceTime ? (
            <div>
              <p className="text-xl font-bold text-blue-600">{stats.nextServiceDate}</p>
              <p className="text-lg font-bold text-gray-400 bg-gray-50 inline-block px-2 rounded mt-1">
                ⏱ {stats.nextServiceTime}
              </p>
            </div>
          ) : (
            <p className="text-xl font-bold text-gray-400">No bookings</p>
          )}
        </div>
      </div>

      {/* RECENT BOOKINGS TABLE (Top 5 Active) */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Upcoming Bookings</h2>
          {/* REMOVED THE "(Excludes Completed)" TEXT HERE */}
        </div>
        
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-xs uppercase text-gray-400 font-bold">
            <tr>
              <th className="p-5">Date</th>
              <th className="p-5">Customer</th>
              <th className="p-5">Service</th>
              <th className="p-5">Status</th>
              <th className="p-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {recentBookings.map((b) => {
              // Helper to style badge based on status
              const status = b.status ? b.status.toLowerCase() : 'pending';
              let badgeColor = 'bg-gray-100 text-gray-600';
              if (status === 'confirmed') badgeColor = 'bg-green-100 text-green-700';
              if (status === 'pending') badgeColor = 'bg-yellow-100 text-yellow-700';

              return (
                <tr key={b.id} className="hover:bg-gray-50 transition">
                  <td className="p-5">
                    <p className="font-bold text-gray-800">{b.booking_date}</p>
                    <p className="text-xs text-blue-600 font-bold">{b.time_slot}</p>
                  </td>
                  <td className="p-5">
                    <p className="font-bold text-gray-800">{b.customer_name}</p>
                    <p className="text-xs text-gray-400">{b.phone_no}</p>
                  </td>
                  <td className="p-5 text-gray-600 text-sm">{b.service_name}</td>
                  
                  {/* Status Column */}
                  <td className="p-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${badgeColor}`}>
                      {b.status || 'Pending'}
                    </span>
                  </td>

                  <td className="p-5 text-right">
                    <button 
                      onClick={() => handleCancel(b.id)}
                      className="text-red-500 hover:text-red-700 text-xs font-bold border border-red-100 px-3 py-1 rounded hover:bg-red-50 transition"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              );
            })}
            {recentBookings.length === 0 && (
               <tr>
                 <td colSpan={5} className="p-8 text-center text-gray-400">No active upcoming bookings.</td>
               </tr>
            )}
          </tbody>
        </table>
<<<<<<< HEAD
        </div>
=======
import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    revenue: 0,
    nextServiceDate: "No bookings",
    nextServiceTime: "",
  });
  const [recentBookings, setRecentBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);

    // 1. Get Services (for Revenue Calculation)
    const { data: services } = await supabase.from("services").select("title, price");
    const priceMap: Record<string, number> = {};
    services?.forEach((s) => {
      priceMap[s.title] = s.price;
    });

    // 2. Get ALL Bookings (Ordered by Date)
    const { data: bookings } = await supabase
      .from("bookings")
      .select("*")
      .order("booking_date", { ascending: true }) 
      .order("time_slot", { ascending: true });

    if (bookings) {
      // --- A. CALCULATE TOTALS ---
      const total = bookings.length;

      const totalRevenue = bookings.reduce((sum, b) => {
        const status = b.status ? b.status.toLowerCase() : "";
        // Only exclude if explicitly cancelled
        if (status === 'cancelled' || status === 'cancel') return sum;
        
        const price = priceMap[b.service_name] || 0;
        return sum + price;
      }, 0);


      // --- B. FILTER FOR "UPCOMING" LIST ---
      // Logic: Hide anything that is "done", "completed", or "cancelled"
      const activeBookings = bookings.filter((b) => {
        const status = b.status ? b.status.toLowerCase() : "pending";
        
        return (
          status !== 'done' && 
          status !== 'completed' && 
          status !== 'cancelled' &&
          status !== 'cancel'
        );
      });

      // --- C. DETERMINE NEXT SERVICE ---
      let nextDate = "No upcoming bookings";
      let nextTime = "";
      
      if (activeBookings.length > 0) {
        nextDate = activeBookings[0].booking_date; 
        nextTime = activeBookings[0].time_slot;
      }

      setStats({
        totalBookings: total,
        revenue: totalRevenue,
        nextServiceDate: nextDate,
        nextServiceTime: nextTime,
      });

      // --- D. SET TABLE DATA (Top 5 Active Only) ---
      setRecentBookings(activeBookings.slice(0, 5));
    }

    setLoading(false);
  };

  const handleCancel = async (id: number) => {
    if(!confirm("Are you sure you want to cancel this booking?")) return;
    
    // Deleting the booking
    const { error } = await supabase.from("bookings").delete().eq("id", id);
    
    if (!error) fetchDashboardData(); 
  };

  if (loading) return <div className="p-10 text-blue-600 font-bold">Loading Dashboard...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-900 mb-2">Dashboard</h1>
      <p className="text-gray-500 mb-8">Overview of your business</p>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        
        {/* Total Bookings */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <p className="text-gray-500 text-sm font-medium mb-1">Total Bookings</p>
          <p className="text-4xl font-bold text-gray-800">{stats.totalBookings}</p>
        </div>

        {/* Revenue */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <p className="text-gray-500 text-sm font-medium mb-1">Estimated Revenue</p>
          <p className="text-4xl font-bold text-green-600">₹{stats.revenue.toLocaleString()}</p>
        </div>

        {/* Next Service */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
          <p className="text-gray-500 text-sm font-medium mb-2">Next Service</p>
          {stats.nextServiceTime ? (
            <div>
              <p className="text-xl font-bold text-blue-600">{stats.nextServiceDate}</p>
              <p className="text-lg font-bold text-gray-400 bg-gray-50 inline-block px-2 rounded mt-1">
                ⏱ {stats.nextServiceTime}
              </p>
            </div>
          ) : (
            <p className="text-xl font-bold text-gray-400">No bookings</p>
          )}
        </div>
      </div>

      {/* RECENT BOOKINGS TABLE (Top 5 Active) */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Upcoming Bookings</h2>
          {/* REMOVED THE "(Excludes Completed)" TEXT HERE */}
        </div>
        
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-xs uppercase text-gray-400 font-bold">
            <tr>
              <th className="p-5">Date</th>
              <th className="p-5">Customer</th>
              <th className="p-5">Service</th>
              <th className="p-5">Status</th>
              <th className="p-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {recentBookings.map((b) => {
              // Helper to style badge based on status
              const status = b.status ? b.status.toLowerCase() : 'pending';
              let badgeColor = 'bg-gray-100 text-gray-600';
              if (status === 'confirmed') badgeColor = 'bg-green-100 text-green-700';
              if (status === 'pending') badgeColor = 'bg-yellow-100 text-yellow-700';

              return (
                <tr key={b.id} className="hover:bg-gray-50 transition">
                  <td className="p-5">
                    <p className="font-bold text-gray-800">{b.booking_date}</p>
                    <p className="text-xs text-blue-600 font-bold">{b.time_slot}</p>
                  </td>
                  <td className="p-5">
                    <p className="font-bold text-gray-800">{b.customer_name}</p>
                    <p className="text-xs text-gray-400">{b.phone_no}</p>
                  </td>
                  <td className="p-5 text-gray-600 text-sm">{b.service_name}</td>
                  
                  {/* Status Column */}
                  <td className="p-5">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${badgeColor}`}>
                      {b.status || 'Pending'}
                    </span>
                  </td>

                  <td className="p-5 text-right">
                    <button 
                      onClick={() => handleCancel(b.id)}
                      className="text-red-500 hover:text-red-700 text-xs font-bold border border-red-100 px-3 py-1 rounded hover:bg-red-50 transition"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              );
            })}
            {recentBookings.length === 0 && (
               <tr>
                 <td colSpan={5} className="p-8 text-center text-gray-400">No active upcoming bookings.</td>
               </tr>
            )}
          </tbody>
        </table>
>>>>>>> 5ca6efa4605bd02a7505e9add57bb02070d0a597
=======
>>>>>>> richa-changes
      </div>
    </div>
  );
}