"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";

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

  // Fetch bookings on load
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("booking_date", { ascending: false });

    if (error) console.error("Error fetching bookings:", error);
    else setBookings(data || []);
    
    setLoading(false);
  };

  // Delete booking
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("Are you sure you want to cancel this booking?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("bookings").delete().eq("id", id);

    if (!error) {
      setBookings(bookings.filter((b) => b.id !== id));
    } else {
      alert("Failed to delete booking");
    }
  };

  if (loading) return <div className="p-10 text-gray-500">Loading Dashboard...</div>;

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500">Overview of your business</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Bookings</h3>
          <p className="text-3xl font-bold text-gray-800 mt-2">{bookings.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Estimated Revenue</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            ₹{(bookings.length * 999).toLocaleString()}
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Next Service</h3>
          <p className="text-xl font-bold text-blue-600 mt-2">
            {bookings.length > 0 ? bookings[0].time_slot : "N/A"}
          </p>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-800">Recent Bookings</h2>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Date</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Customer</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Service</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase">Payment</th>
              <th className="p-4 text-xs font-semibold text-gray-500 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bookings.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  No bookings yet.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-blue-50 transition">
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{booking.booking_date}</div>
                    <div className="text-xs text-blue-600 font-bold">{booking.time_slot}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-gray-900">{booking.customer_name}</div>
                    <div className="text-xs text-gray-500">{booking.phone_no}</div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">{booking.service_name}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold border ${
                      booking.payment_method === 'QR Code' 
                        ? 'bg-purple-100 text-purple-700 border-purple-200' 
                        : 'bg-green-100 text-green-700 border-green-200'
                    }`}>
                      {booking.payment_method}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(booking.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-semibold hover:underline"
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