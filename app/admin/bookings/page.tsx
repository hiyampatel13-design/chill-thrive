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
  status: string;
  payment_status: string;
};

export default function BookingsAdmin() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    const { data } = await supabase.from("bookings").select("*").order("id", { ascending: false });
    setBookings(data || []);
    setLoading(false);
  };

  const createTestBooking = async () => {
    const { error } = await supabase.from("bookings").insert([
      {
        customer_name: "Test User",
        email: "test@gmail.com",
        phone_no: "9998887776",
        service_name: "Ice Bath Test",
        booking_date: new Date().toISOString().split('T')[0],
        time_slot: "10:00 AM",
        status: "pending",
        payment_status: "unpaid",
        payment_method: "Pay at Venue"
      }
    ]);
    
    if (error) alert("Error: " + error.message);
    else {
      alert("Test booking added!");
      fetchBookings();
    }
  };

  const updateStatus = async (id: number, column: string, value: string) => {
    const { error } = await supabase.from("bookings").update({ [column]: value }).eq("id", id);
    if (error) alert("Update failed");
    else fetchBookings();
  };

  // --- FIXED EXPORT FUNCTION ---
  const exportToCSV = () => {
    if (bookings.length === 0) return alert("No data to export!");
    
    // 1. Define Headers
    const headers = ["ID,Customer,Phone,Service,Date,Time,Status,Payment"];
    
    // 2. Format Rows
    const rows = bookings.map(b => {
      // Escape quotes in names/services to prevent CSV errors
      const safeName = b.customer_name?.replace(/"/g, '""') || "";
      const safeService = b.service_name?.replace(/"/g, '""') || "";
      
      return [
        b.id,
        `"${safeName}"`,           // Wrap text in quotes
        `"\t${b.phone_no}"`,       // \t forces Excel to treat as Text (Fixes 1.23E+09)
        `"${safeService}"`,
        `"${b.booking_date}"`,
        `"${b.time_slot}"`,
        `"${b.status}"`,
        `"${b.payment_status}"`
      ].join(",");
    });
    
    // 3. Combine and Download
    const csvContent = [headers, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bookings_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (loading) return <div className="p-10">Loading Bookings...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-900">Booking Management</h1>
        <div className="flex gap-2">
          <button onClick={createTestBooking} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700">
            + Add Test Booking
          </button>
          <button onClick={exportToCSV} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700">
            📥 Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        {bookings.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            No bookings found. Database is connected but empty.
          </div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Service</th>
                <th className="p-4">Date/Time</th>
                <th className="p-4">Status</th>
                <th className="p-4">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="p-4">
                    <p className="font-bold">{b.customer_name}</p>
                    <p className="text-xs text-gray-500">{b.phone_no}</p>
                  </td>
                  <td className="p-4">{b.service_name}</td>
                  <td className="p-4 text-sm">
                    {b.booking_date} <br/>
                    <span className="text-gray-400">{b.time_slot}</span>
                  </td>
                  <td className="p-4">
                    <select 
                      value={b.status || 'pending'} 
                      onChange={(e) => updateStatus(b.id, 'status', e.target.value)}
                      className={`p-2 rounded text-xs font-bold border ${b.status === 'done' ? 'bg-green-100 text-green-700' : 'bg-yellow-50'}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="done">Done</option>
                      <option value="cancel">Cancel</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <select 
                      value={b.payment_status || 'unpaid'} 
                      onChange={(e) => updateStatus(b.id, 'payment_status', e.target.value)}
                      className={`p-2 rounded text-xs font-bold border ${b.payment_status === 'paid' ? 'bg-blue-100 text-blue-700' : 'bg-gray-50'}`}
                    >
                      <option value="unpaid">Unpaid</option>
                      <option value="paid">Paid</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}