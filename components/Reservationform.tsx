"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/utils/supabaseClient";
import { useSearchParams } from "next/navigation";

export default function BookingForm() {
  const searchParams = useSearchParams();
  const preSelectedId = searchParams.get("id");

  const [services, setServices] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    customer_name: "",
    email: "",
    phone_no: "",
    service_name: "",
    booking_date: "",
    time_slot: "",
    payment_method: "Pay at Venue"
  });

  const [selectedServicePrice, setSelectedServicePrice] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Time Slots: 9 AM to 6 PM
  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
    "06:00 PM"
  ];

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await supabase.from("services").select("*");
      if (data) {
        setServices(data);
        if (preSelectedId) {
          const preSelected = data.find((s) => s.id === Number(preSelectedId));
          if (preSelected) {
            setFormData((prev) => ({ ...prev, service_name: preSelected.title }));
            setSelectedServicePrice(preSelected.price);
          }
        }
      }
    };
    fetchServices();
  }, [preSelectedId]);

  const handleServiceChange = (e: any) => {
    const serviceName = e.target.value;
    const service = services.find((s) => s.title === serviceName);
    setFormData({ ...formData, service_name: serviceName });
    setSelectedServicePrice(service ? service.price : 0);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.customer_name || !formData.phone_no || !formData.service_name || !formData.booking_date || !formData.time_slot) {
      alert("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    // 1. Save to Database
    const { error } = await supabase.from("bookings").insert([{
      ...formData,
      status: "pending",
      payment_status: "unpaid"
    }]);

    if (error) {
      alert("Error: " + error.message);
    } else {
      // 2. Trigger Email
      // NOTE: Ensure you have the file 'app/api/send-email/route.ts' created!
      try {
        await fetch("/api/send-email", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: formData.email,
            subject: "Booking Confirmation - Chill Thrive",
            name: formData.customer_name,
            service: formData.service_name,
            date: formData.booking_date,
            time: formData.time_slot
          }),
        });
      } catch (err) {
        console.error("Email trigger failed", err);
      }

      // 3. Show Success Window
      setShowSuccessModal(true);
      
      setFormData({
        customer_name: "",
        email: "",
        phone_no: "",
        service_name: "",
        booking_date: "",
        time_slot: "",
        payment_method: "Pay at Venue"
      });
      setSelectedServicePrice(0);
    }
    setLoading(false);
  };

  return (
    <div className="relative">
      
      {/* SUCCESS POPUP */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 animate-fade-in p-4">
          <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl text-green-600">✓</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-500 mb-6 text-sm">
              We have received your booking, <b>{formData.customer_name}</b>. A confirmation has been sent to your email.
            </p>
            <button 
              onClick={() => setShowSuccessModal(false)}
              className="bg-blue-600 text-white w-full py-3 rounded-xl font-bold hover:bg-blue-700 transition"
            >
              Okay, Great!
            </button>
          </div>
        </div>
      )}

      {/* MAIN FORM */}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100">
        <div className="space-y-4">
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Full Name *</label>
            <input
              suppressHydrationWarning
              type="text"
              className="w-full border p-3 rounded-xl focus:ring-2 ring-blue-200 outline-none"
              placeholder="John Doe"
              value={formData.customer_name}
              onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Phone *</label>
              <input
                suppressHydrationWarning
                type="tel"
                className="w-full border p-3 rounded-xl focus:ring-2 ring-blue-200 outline-none"
                placeholder="9876543210"
                value={formData.phone_no}
                onChange={(e) => setFormData({ ...formData, phone_no: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
              <input
                suppressHydrationWarning
                type="email"
                className="w-full border p-3 rounded-xl focus:ring-2 ring-blue-200 outline-none"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Select Service *</label>
            <select
              suppressHydrationWarning
              className="w-full border p-3 rounded-xl focus:ring-2 ring-blue-200 outline-none bg-white"
              value={formData.service_name}
              onChange={handleServiceChange}
            >
              <option value="">-- Choose Therapy --</option>
              {services.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title} (₹{s.price})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Date *</label>
              <input
                suppressHydrationWarning
                type="date"
                className="w-full border p-3 rounded-xl focus:ring-2 ring-blue-200 outline-none"
                value={formData.booking_date}
                onChange={(e) => setFormData({ ...formData, booking_date: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Time Slot *</label>
              <select
                suppressHydrationWarning
                className="w-full border p-3 rounded-xl focus:ring-2 ring-blue-200 outline-none bg-white"
                value={formData.time_slot}
                onChange={(e) => setFormData({ ...formData, time_slot: e.target.value })}
              >
                <option value="">-- Select Time --</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>

          {selectedServicePrice > 0 && (
            <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
              <p className="text-gray-500 text-xs uppercase font-bold tracking-wider mb-1">Total Amount</p>
              <p className="text-3xl font-extrabold text-blue-700">₹{selectedServicePrice}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Payment Method</label>
            <select
              suppressHydrationWarning
              className="w-full border p-3 rounded-xl focus:ring-2 ring-blue-200 outline-none bg-white"
              value={formData.payment_method}
              onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })}
            >
              <option value="Pay at Venue">Pay at Venue</option>
              <option value="UPI">UPI / GPay</option>
              <option value="Card">Credit/Debit Card</option>
              <option value="Cash">Cash</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:bg-gray-400"
          >
            {loading ? "Processing..." : "Confirm Booking"}
          </button>
        </div>
      </form>
    </div>
  );
}