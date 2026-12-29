"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/utils/supabaseClient";
import { useSearchParams } from "next/navigation";
import {
  User,
  CalendarDays,
  Wallet,
  Banknote,
  QrCode,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
} from "lucide-react";

export default function BookingForm() {
  const searchParams = useSearchParams();
  const preSelectedId = searchParams.get("id");

  const [services, setServices] = useState<any[]>([]);
  const [servicesLoaded, setServicesLoaded] = useState(false);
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
      try {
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
      } finally {
        setServicesLoaded(true);
      }
    };
    fetchServices();
  }, [preSelectedId]);

  // Allow Escape key to dismiss confirmation modal
  useEffect(() => {
    if (!showSuccessModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowSuccessModal(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [showSuccessModal]);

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

  const hasSummarySelection = Boolean(
    formData.service_name || formData.booking_date || formData.time_slot
  );

  return (
    <div className="relative">
      {/* SUCCESS MODAL */}
      {showSuccessModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-confirmed-title"
          onClick={() => setShowSuccessModal(false)}
          className="fixed inset-0 bg-[#0B2545]/60 backdrop-blur-sm flex justify-center items-center z-50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white p-7 sm:p-8 rounded-3xl border border-[#D6EAF8] shadow-[0_30px_70px_-24px_rgba(11,37,69,0.45)] max-w-sm w-full text-center"
          >
            <div className="w-16 h-16 bg-[#EAF2FA] rounded-full flex items-center justify-center mx-auto mb-4 ring-4 ring-[#D6EAF8]/60">
              <CheckCircle2 size={32} className="text-[#1565C0]" aria-hidden="true" />
            </div>
            <h2
              id="booking-confirmed-title"
              className="text-2xl font-medium text-[#0B2545] mb-2"
            >
              Booking Confirmed!
            </h2>
            <p className="text-[#2F4F6F] mb-6 text-sm leading-relaxed">
              We have received your booking. A confirmation has been sent to your email.
            </p>
            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className="btn-primary w-full py-3"
            >
              Okay, Great!
            </button>
          </div>
        </div>
      )}

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="ct-card p-5 sm:p-8 lg:p-10 space-y-8"
      >
        {/* Subtle Form Intro (replaces duplicate Book Your Session heading) */}
        <div className="text-center border-b border-[#E6F0FA] pb-5">
          <h2 className="text-xl sm:text-2xl font-light tracking-[0.04em] text-[#0B2545]">
            Reservation Details
          </h2>
          <p className="text-xs sm:text-sm text-[#2F4F6F] mt-1.5">
            Fields marked with <span className="text-[#1565C0] font-semibold">*</span> are required.
          </p>
        </div>

        {/* SECTION 1: GUEST DETAILS */}
        <fieldset className="space-y-4">
          <legend className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#1565C0] mb-1">
            <User size={15} aria-hidden="true" />
            <span>Guest Details</span>
          </legend>

          <div>
            <label
              htmlFor="booking-name"
              className="block text-sm font-medium text-[#2F4F6F] mb-1.5"
            >
              Full Name <span className="text-[#1565C0]">*</span>
            </label>
            <input
              id="booking-name"
              type="text"
              autoComplete="name"
              className="ct-input min-h-[46px]"
              placeholder="Your full name"
              value={formData.customer_name}
              onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-phone"
                className="block text-sm font-medium text-[#2F4F6F] mb-1.5"
              >
                Phone <span className="text-[#1565C0]">*</span>
              </label>
              <input
                id="booking-phone"
                type="tel"
                autoComplete="tel"
                className="ct-input min-h-[46px]"
                placeholder="9876543210"
                value={formData.phone_no}
                onChange={(e) => setFormData({ ...formData, phone_no: e.target.value })}
              />
            </div>
            <div>
              <label
                htmlFor="booking-email"
                className="block text-sm font-medium text-[#2F4F6F] mb-1.5"
              >
                Email <span className="text-xs font-normal text-[#2F4F6F]/75">(optional)</span>
              </label>
              <input
                id="booking-email"
                type="email"
                autoComplete="email"
                className="ct-input min-h-[46px]"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>
        </fieldset>

        <div className="h-px bg-[#E6F0FA]" aria-hidden="true" />

        {/* SECTION 2: SESSION SELECTION */}
        <fieldset className="space-y-5">
          <legend className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#1565C0] mb-1">
            <CalendarDays size={15} aria-hidden="true" />
            <span>Session Selection</span>
          </legend>

          <div>
            <label
              htmlFor="booking-service"
              className="block text-sm font-medium text-[#2F4F6F] mb-1.5"
            >
              Select Service <span className="text-[#1565C0]">*</span>
            </label>
            <select
              id="booking-service"
              className="ct-input min-h-[46px]"
              value={formData.service_name}
              onChange={handleServiceChange}
            >
              <option value="">
                {!servicesLoaded ? "Loading services..." : "-- Choose Therapy --"}
              </option>
              {services.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title} (₹{s.price})
                </option>
              ))}
            </select>

            {servicesLoaded && services.length === 0 && (
              <p
                role="status"
                aria-live="polite"
                className="mt-2.5 flex items-start gap-2 rounded-2xl bg-[#EAF2FA] border border-[#D6EAF8] px-3.5 py-2.5 text-xs leading-relaxed text-[#1E3A5F]"
              >
                <Info size={15} className="text-[#1565C0] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Live services could not be loaded right now. Please check back shortly or contact us for assistance.
                </span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-date"
                className="block text-sm font-medium text-[#2F4F6F] mb-1.5"
              >
                Date <span className="text-[#1565C0]">*</span>
              </label>
              <input
                id="booking-date"
                type="date"
                className="ct-input min-h-[46px]"
                value={formData.booking_date}
                onChange={(e) => setFormData({ ...formData, booking_date: e.target.value })}
              />
            </div>

            <div className="flex flex-col justify-end">
              <p className="text-xs text-[#2F4F6F]/80 bg-[#F8FBFE] border border-[#D6EAF8] rounded-2xl px-4 py-3 min-h-[46px] flex items-center gap-2">
                <Clock size={14} className="text-[#1565C0] shrink-0" aria-hidden="true" />
                <span>
                  {formData.time_slot
                    ? `Selected time: ${formData.time_slot}`
                    : "Choose a preferred time slot below"}
                </span>
              </p>
            </div>
          </div>

          {/* Accessible Time Slot Pills (uses exact existing timeSlots & formData.time_slot) */}
          <div role="group" aria-labelledby="booking-time-label">
            <span
              id="booking-time-label"
              className="block text-sm font-medium text-[#2F4F6F] mb-2"
            >
              Time Slot <span className="text-[#1565C0]">*</span>
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {timeSlots.map((slot) => {
                const isSelected = formData.time_slot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setFormData({ ...formData, time_slot: slot })}
                    className={`min-h-[42px] rounded-xl px-2.5 py-2 text-xs sm:text-[13px] font-medium border transition-colors ${
                      isSelected
                        ? "bg-[#1565C0] border-[#1565C0] text-white shadow-sm"
                        : "bg-[#F8FBFE] border-[#D6EAF8] text-[#1E3A5F] hover:bg-[#EAF2FA] hover:border-[#7FB3D5]"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </fieldset>

        <div className="h-px bg-[#E6F0FA]" aria-hidden="true" />

        {/* SECTION 3: PAYMENT METHOD */}
        <fieldset className="space-y-4">
          <legend className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#1565C0] mb-1">
            <Wallet size={15} aria-hidden="true" />
            <span>Payment Method</span>
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                value: "Pay at Venue",
                label: "Pay at Venue",
                hint: "Complete payment on arrival",
                icon: <Banknote size={18} aria-hidden="true" />,
              },
              {
                value: "QR Code",
                label: "Pay via QR (GPay/PhonePe)",
                hint: "Scan UPI code & show screenshot",
                icon: <QrCode size={18} aria-hidden="true" />,
              },
            ].map((option) => {
              const checked = formData.payment_method === option.value;
              const inputId =
                option.value === "Pay at Venue"
                  ? "payment-venue"
                  : "payment-qr";

              return (
                <label
                  key={option.value}
                  htmlFor={inputId}
                  className={`flex items-start gap-3 p-4 border rounded-2xl cursor-pointer transition-all min-h-[68px] ${
                    checked
                      ? "border-[#1565C0] bg-[#EAF2FA] ring-1 ring-[#1565C0]/30 shadow-sm"
                      : "border-[#D6EAF8] bg-[#F8FBFE] hover:bg-[#EAF2FA]/60"
                  }`}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={checked}
                    onChange={(e) =>
                      setFormData({ ...formData, payment_method: e.target.value })
                    }
                    className="mt-1 accent-[#1565C0]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#0B2545]">
                      <span className="text-[#1565C0] shrink-0">{option.icon}</span>
                      <span>{option.label}</span>
                    </div>
                    <p className="text-xs text-[#2F4F6F] mt-0.5">{option.hint}</p>
                  </div>
                </label>
              );
            })}
          </div>

          {formData.payment_method === "QR Code" && (
            <div className="p-5 border border-dashed border-[#7FB3D5] rounded-2xl text-center bg-[#F4F9FE]">
              <p className="text-sm mb-3 font-semibold text-[#0B2545]">
                Scan to Pay
              </p>
              <div className="inline-block bg-white p-2 rounded-2xl border border-[#D6EAF8] shadow-sm">
                <img
                  src="/qr-placeholder.png"
                  alt="QR Code"
                  className="mx-auto w-32 h-32 object-contain"
                />
              </div>
              <p className="text-xs text-[#2F4F6F] mt-3">
                After payment, show the screenshot at the venue.
              </p>
            </div>
          )}
        </fieldset>

        {/* LIVE BOOKING SUMMARY */}
        {(hasSummarySelection || selectedServicePrice > 0) && (
          <div className="rounded-2xl bg-gradient-to-br from-[#0B2545] to-[#133B5C] text-white p-5 sm:p-6 shadow-md space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A9CCE3]">
              Booking Summary
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <div>
                <dt className="text-xs text-[#D6EAF8]/80">Service</dt>
                <dd className="font-medium text-white">
                  {formData.service_name || "Not selected"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#D6EAF8]/80">Payment</dt>
                <dd className="font-medium text-white">{formData.payment_method}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#D6EAF8]/80">Date</dt>
                <dd className="font-medium text-white">
                  {formData.booking_date || "Not selected"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#D6EAF8]/80">Time Slot</dt>
                <dd className="font-medium text-white">
                  {formData.time_slot || "Not selected"}
                </dd>
              </div>
            </dl>
            {selectedServicePrice > 0 && (
              <div className="pt-3 border-t border-white/15 flex items-baseline justify-between gap-3">
                <span className="text-xs uppercase tracking-[0.2em] text-[#D6EAF8]">
                  Total Amount
                </span>
                <span className="text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  ₹{selectedServicePrice}
                </span>
              </div>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3.5 text-sm sm:text-base gap-2"
        >
          {loading && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
          <span>{loading ? "Confirming..." : "Confirm Booking"}</span>
        </button>
      </form>
    </div>
  );
}
