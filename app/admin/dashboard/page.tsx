"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient"; // Uses your existing helper
import { useRouter } from "next/navigation";

// Define the shape of a booking matches your DB columns
type Booking = {
  id: number;
  customer_name: string;
  email: string;
  phone_no: string;
  service_name: string;
  booking_date: string;
  time_slot: string;
  payment_method: string;
  created_at: string;
};

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // 1. Fetch Bookings on Load
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    // Select all columns from the 'bookings' table
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("booking_date", { ascending: false }); // Newest dates first

    if (error) {
      console.error("Error fetching bookings:", error);
    } else {
      setBookings(data || []);
    }
    setLoading(false);
  };

  // 2. Delete Booking Function
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("Are you sure you want to cancel this booking?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("bookings").delete().eq("id", id);

    if (error) {
      alert("Failed to delete");
    } else {
      // Remove from screen immediately
      setBookings(bookings.filter((b) => b.id !== id));
    }
  };

  // 3. Logout Function
  const handleLogout = () => {
    router.push("/admin"); // Redirects back to login
  };

  if (loading) return <div className="p-10 text-center">Loading Dashboard...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <button 
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <h3 className="text-gray-500 text-sm font-medium">Total Bookings</h3>
          <p className="text-3xl font-bold text-gray-800">{bookings.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <h3 className="text-gray-500 text-sm font-medium">Upcoming</h3>
          <p className="text-3xl font-bold text-gray-800">
            {bookings.filter(b => new Date(b.booking_date) >= new Date()).length}
          </p>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 font-semibold text-gray-600 text-sm uppercase">Date & Time</th>
              <th className="p-4 font-semibold text-gray-600 text-sm uppercase">Customer</th>
              <th className="p-4 font-semibold text-gray-600 text-sm uppercase">Service</th>
              <th className="p-4 font-semibold text-gray-600 text-sm uppercase">Payment</th>
              <th className="p-4 font-semibold text-gray-600 text-sm uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  No bookings found yet.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-blue-50 transition">
                  <td className="p-4">
                    <div className="font-bold text-gray-800">{booking.booking_date}</div>
                    <div className="text-sm text-blue-600 font-medium">{booking.time_slot}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{booking.customer_name}</div>
                    <div className="text-xs text-gray-500">{booking.email}</div>
                    <div className="text-xs text-gray-500">{booking.phone_no}</div>
                  </td>
                  <td className="p-4 text-gray-700">{booking.service_name}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold 
                      ${booking.payment_method === 'QR Code' 
                        ? 'bg-purple-100 text-purple-700 border border-purple-200' 
                        : 'bg-green-100 text-green-700 border border-green-200'}`}>
                      {booking.payment_method}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(booking.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-medium hover:underline"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}