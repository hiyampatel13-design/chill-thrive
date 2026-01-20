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

  // Time Slots
  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", 
    "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"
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
      // 2. Trigger Email Notification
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

      setShowSuccessModal(true);
      
      // Reset Form
      setFormData({
        customer_name: "", email: "", phone_no: "", service_name: "",
        booking_date: "", time_slot: "", payment_method: "Pay at Venue"
      });
      setSelectedServicePrice(0);
    }
    setLoading(false);
  };

  return (
    <div className="relative">
      {/* SUCCESS MODAL */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
          <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-sm w-full text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl text-green-600">✓</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-500 mb-6 text-sm">We have received your booking. A confirmation has been sent to your email.</p>
            <button onClick={() => setShowSuccessModal(false)} className="bg-blue-600 text-white w-full py-3 rounded-xl font-bold hover:bg-blue-700 transition">
              Okay, Great!
            </button>
          </div>
        </div>
      )}

      {/* FORM */}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg border border-blue-100 space-y-4">
        <h2 className="text-2xl font-semibold text-center text-blue-900">Book Your Session</h2>
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Full Name *</label>
          <input type="text" className="w-full border p-3 rounded-xl outline-none focus:ring-2 ring-blue-200" placeholder="John Doe" value={formData.customer_name} onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Phone *</label>
            <input type="tel" className="w-full border p-3 rounded-xl outline-none focus:ring-2 ring-blue-200" placeholder="9876543210" value={formData.phone_no} onChange={(e) => setFormData({ ...formData, phone_no: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Email</label>
            <input type="email" className="w-full border p-3 rounded-xl outline-none focus:ring-2 ring-blue-200" placeholder="john@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Select Service *</label>
          <select className="w-full border p-3 rounded-xl outline-none bg-white focus:ring-2 ring-blue-200" value={formData.service_name} onChange={handleServiceChange}>
            <option value="">-- Choose Therapy --</option>
            {services.map((s) => (
              <option key={s.id} value={s.title}>{s.title} (₹{s.price})</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Date *</label>
            <input type="date" className="w-full border p-3 rounded-xl focus:ring-2 ring-blue-200" value={formData.booking_date} onChange={(e) => setFormData({ ...formData, booking_date: e.target.value })} />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">Time Slot *</label>
            <select className="w-full border p-3 rounded-xl bg-white focus:ring-2 ring-blue-200" value={formData.time_slot} onChange={(e) => setFormData({ ...formData, time_slot: e.target.value })}>
              <option value="">-- Select Time --</option>
              {timeSlots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
            </select>
          </div>
        </div>

        {/* PAYMENT METHOD WITH QR */}
        <div>
          <h3 className="text-sm font-bold text-gray-700 mb-2">Payment Method</h3>
          <div className="space-y-2">
            {["Pay at Venue", "QR Code"].map((method) => (
              <label key={method} className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition ${formData.payment_method === method ? "border-blue-600 bg-blue-50" : ""}`}>
                <input type="radio" name="payment" value={method} checked={formData.payment_method === method} onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })} />
                <span className="text-sm font-medium">{method === "QR Code" ? "Pay via QR (GPay/PhonePe)" : method}</span>
              </label>
            ))}
          </div>
        </div>

        {formData.payment_method === "QR Code" && (
          <div className="mt-4 p-4 border rounded-xl text-center bg-gray-50 border-dashed border-blue-300">
            <p className="text-sm mb-2 font-bold text-blue-800">Scan to Pay</p>
            <img src="/qr-placeholder.png" alt="QR Code" className="mx-auto w-32 h-32 object-contain" />
            <p className="text-[10px] text-gray-500 mt-2">After payment, show the screenshot at the venue.</p>
          </div>
        )}

        {selectedServicePrice > 0 && (
          <div className="bg-blue-600 p-4 rounded-xl text-center text-white shadow-inner">
            <p className="text-xs uppercase font-bold opacity-80">Total Amount</p>
            <p className="text-3xl font-extrabold">₹{selectedServicePrice}</p>
          </div>
        )}

        <button type="submit" disabled={loading} className="w-full bg-blue-700 text-white font-bold py-4 rounded-xl hover:bg-blue-800 transition shadow-lg disabled:bg-gray-400">
          {loading ? "Confirming..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}