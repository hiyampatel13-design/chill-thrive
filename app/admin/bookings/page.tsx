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
  payment_method: string;
};

export default function BookingsAdmin() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [services, setServices] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedServicePrice, setSelectedServicePrice] = useState(0);
  
  const [formData, setFormData] = useState({
    customer_name: "",
    email: "",
    phone_no: "",
    service_name: "",
    booking_date: "",
    time_slot: "",
    status: "confirmed",
    payment_status: "paid",
    payment_method: "Cash"
  });

  // Time Slots
  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
    "06:00 PM"
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const { data: bookingData } = await supabase
      .from("bookings")
      .select("*")
      .order("booking_date", { ascending: true }); 
    
    setBookings(bookingData || []);

    const { data: serviceData } = await supabase.from("services").select("*");
    setServices(serviceData || []);
    setLoading(false);
  };

  // --- NEW: DELETE BOOKING FUNCTION ---
  const handleDeleteBooking = async (id: number) => {
    if (!confirm("Are you sure you want to PERMANENTLY delete this booking?")) return;

    const { error } = await supabase
      .from("bookings")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Delete failed: " + error.message);
    } else {
      alert("Booking deleted successfully!");
      fetchData(); // Refresh the list
    }
  };

  const handleInputChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleServiceChange = (e: any) => {
    const serviceName = e.target.value;
    const service = services.find(s => s.title === serviceName);
    setFormData({ ...formData, service_name: serviceName });
    setSelectedServicePrice(service ? service.price : 0);
  };

  const handleAddBooking = async () => {
    if (!formData.customer_name || !formData.service_name || !formData.booking_date) {
      return alert("Please fill in Name, Service, and Date!");
    }

    const { error } = await supabase.from("bookings").insert([formData]);

    if (error) {
      alert("Error adding booking: " + error.message);
    } else {
      if (formData.email) {
        try {
          fetch("/api/send-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              to: formData.email,
              subject: "Booking Confirmed (Admin Entry)",
              name: formData.customer_name,
              service: formData.service_name,
              date: formData.booking_date,
              time: formData.time_slot
            }),
          });
        } catch (e) { console.log("Email error", e); }
      }

      alert("Booking added successfully!");
      setIsModalOpen(false); 
      setFormData({ 
        customer_name: "", email: "", phone_no: "", service_name: "", 
        booking_date: "", time_slot: "", status: "confirmed", 
        payment_status: "paid", payment_method: "Cash"
      });
      setSelectedServicePrice(0);
      fetchData(); 
    }
  };

  const updateStatus = async (id: number, column: string, value: string) => {
    const { error } = await supabase.from("bookings").update({ [column]: value }).eq("id", id);
    if (error) alert("Update failed");
    else fetchData();
  };

  const exportToCSV = () => {
    if (bookings.length === 0) return alert("No data to export!");
    const headers = ["ID,Customer,Phone,Service,Date,Time,Status,Payment,Method"];
    const rows = bookings.map(b => [
      b.id, `"${b.customer_name}"`, `"\t${b.phone_no}"`, `"${b.service_name}"`,
      `"${b.booking_date}"`, `"${b.time_slot}"`, `"${b.status}"`,
      `"${b.payment_status}"`, `"${b.payment_method || 'N/A'}"`
    ].join(","));
    const csvContent = [headers, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bookings_export.csv`;
    a.click();
  };

  if (loading) return <div className="p-10 text-blue-600 font-bold">Loading...</div>;

  return (
    <div className="p-6 relative">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-900">Booking Management</h1>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsModalOpen(true)} 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 flex items-center gap-2"
          >
            + New Booking
          </button>
          <button onClick={exportToCSV} className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700">
            📥 Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        {bookings.length === 0 ? <div className="p-10 text-center text-gray-500">No bookings found.</div> : (
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-black">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Service</th>
                <th className="p-4">Date/Time</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y text-black">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="p-4">
                    <p className="font-bold text-gray-800">{b.customer_name}</p>
                    <p className="text-xs text-gray-500">{b.phone_no}</p>
                  </td>
                  <td className="p-4">{b.service_name}</td>
                  <td className="p-4 text-sm">
                    {b.booking_date} <br/> <span className="text-gray-400 font-bold">{b.time_slot}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col gap-1">
                      <select 
                        value={b.status ? b.status.toLowerCase() : 'pending'} 
                        onChange={(e) => updateStatus(b.id, 'status', e.target.value)}
                        className={`p-2 rounded text-xs font-bold border outline-none ${
                          (b.status || '').toLowerCase() === 'confirmed' ? 'bg-green-100 text-green-700' : 
                          (b.status || '').toLowerCase() === 'done' ? 'bg-gray-100 text-gray-700' :
                          'bg-yellow-50 text-yellow-700'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="done">Done</option>
                        <option value="cancel">Cancelled</option>
                      </select>
                      
                      <select 
                        value={b.payment_status || 'unpaid'} 
                        onChange={(e) => updateStatus(b.id, 'payment_status', e.target.value)}
                        className={`p-2 rounded text-[10px] font-bold border outline-none ${
                          b.payment_status === 'paid' ? 'bg-blue-100 text-blue-700' : 'bg-gray-50 text-gray-600'
                        }`}
                      >
                        <option value="unpaid">Unpaid</option>
                        <option value="paid">Paid</option>
                      </select>
                    </div>
                  </td>
                  {/* --- NEW: DELETE ACTION BUTTON --- */}
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => handleDeleteBooking(b.id)}
                      className="text-red-500 hover:bg-red-50 p-2 rounded-lg font-bold text-xs transition-colors border border-red-100"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* MODAL SECTION (Stayed the same as your code) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md animate-fade-in relative h-[90vh] overflow-y-auto text-black">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-red-500 font-bold text-xl">✕</button>
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Add Admin Booking</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Customer Name</label>
                <input name="customer_name" value={formData.customer_name} onChange={handleInputChange} className="w-full border p-2 rounded outline-none" placeholder="e.g. Rahul Sharma" />
              </div>
              <div className="flex gap-4">
                <div className="w-1/2">
                    <label className="block text-sm font-bold text-gray-700 mb-1">Phone</label>
                    <input name="phone_no" value={formData.phone_no} onChange={handleInputChange} className="w-full border p-2 rounded outline-none" placeholder="98765..." />
                </div>
                <div className="w-1/2">
                    <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
                    <input name="email" value={formData.email} onChange={handleInputChange} className="w-full border p-2 rounded outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Service</label>
                <select name="service_name" value={formData.service_name} onChange={handleServiceChange} className="w-full border p-2 rounded outline-none bg-white">
                  <option value="">-- Select Service --</option>
                  {services.map((s) => <option key={s.id} value={s.title}>{s.title} (₹{s.price})</option>)}
                </select>
              </div>

              <div className="flex gap-4">
                <div className="w-1/2">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Date</label>
                  <input type="date" name="booking_date" value={formData.booking_date} onChange={handleInputChange} className="w-full border p-2 rounded outline-none" />
                </div>
                <div className="w-1/2">
                  <label className="block text-sm font-bold text-gray-700 mb-1">Time Slot</label>
                  <select name="time_slot" value={formData.time_slot} onChange={handleInputChange} className="w-full border p-2 rounded outline-none bg-white">
                    <option value="">-- Time --</option>
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              {selectedServicePrice > 0 && (
                  <div className="bg-gray-100 p-3 rounded text-center">
                    <p className="text-xs text-gray-500 font-bold">AMOUNT TO COLLECT</p>
                    <p className="text-xl font-bold text-green-700">₹{selectedServicePrice}</p>
                  </div>
              )}

              <div className="border-t pt-4 mt-4">
                <p className="text-xs font-bold text-gray-400 uppercase mb-3">Payment Info</p>
                <div className="flex gap-4 mb-3">
                  <div className="w-1/2">
                    <label className="block text-sm font-bold text-gray-700 mb-1">Status</label>
                    <select name="status" value={formData.status} onChange={handleInputChange} className="w-full border p-2 rounded bg-gray-50">
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="done">Done</option>
                      <option value="cancel">Cancelled</option>
                    </select>
                  </div>
                  <div className="w-1/2">
                    <label className="block text-sm font-bold text-gray-700 mb-1">Paid?</label>
                    <select name="payment_status" value={formData.payment_status} onChange={handleInputChange} className="w-full border p-2 rounded bg-gray-50">
                      <option value="unpaid">Unpaid</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Payment Method</label>
                  <select name="payment_method" value={formData.payment_method} onChange={handleInputChange} className="w-full border p-2 rounded bg-gray-50">
                    <option value="Cash">Cash</option>
                    <option value="UPI">UPI / GPay</option>
                    <option value="Card">Credit/Debit Card</option>
                    <option value="Pay at Venue">Pay at Venue</option>
                  </select>
                </div>
              </div>

              <button onClick={handleAddBooking} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition mt-4 shadow-lg">Save Booking</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}