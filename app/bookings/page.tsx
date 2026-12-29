import { Suspense } from "react";
import Link from "next/link";
import { Sparkles, CalendarDays, CheckCircle2 } from "lucide-react";
import BookingForm from "@/components/Reservationform";

export default function BookPage() {
  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#F4F9FE] via-[#EBF4FC] to-[#E6F0FA] px-4 sm:px-6 pt-16 sm:pt-20 lg:pt-24 pb-20 text-[#1E3A5F]">
      {/* Subtle atmospheric icy-blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#D6EAF8]/55 blur-3xl"
      />

      {/* Editorial Page Introduction */}
      <section className="relative z-10 max-w-4xl mx-auto text-center mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
          <span className="ct-eyebrow">Chill Thrive</span>
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
        </div>
        <h1 className="ct-h1">Book Your Session</h1>
        <div className="ct-divider my-6" aria-hidden="true" />
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#2F4F6F] leading-[1.85]">
          Experience the ultimate recovery and wellness therapy.
        </p>

        {/* Subtle visual overview matching the existing booking form flow */}
        <ol className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-5 text-xs sm:text-sm text-[#2F4F6F]">
          <li className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#D6EAF8] px-4 py-2 shadow-sm">
            <Sparkles size={15} className="text-[#1565C0]" aria-hidden="true" />
            <span>1. Select Service</span>
          </li>
          <li className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#D6EAF8] px-4 py-2 shadow-sm">
            <CalendarDays size={15} className="text-[#1565C0]" aria-hidden="true" />
            <span>2. Choose Date &amp; Time</span>
          </li>
          <li className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-[#D6EAF8] px-4 py-2 shadow-sm">
            <CheckCircle2 size={15} className="text-[#1565C0]" aria-hidden="true" />
            <span>3. Confirm Booking</span>
          </li>
        </ol>
      </section>

      {/* Existing Booking Form (untouched logic & Member 2 implementation) */}
      <section className="relative z-10 max-w-2xl mx-auto">
        {/* CRITICAL: Suspense is REQUIRED here because Reservationform uses useSearchParams().
          Without this, Vercel builds will fail with a "client-side deoptimization" error.
        */}
        <Suspense
          fallback={
            <div
              className="ct-card flex flex-col items-center justify-center p-12 text-center"
              role="status"
              aria-live="polite"
            >
              <div
                className="animate-spin rounded-full h-12 w-12 border-4 border-[#7FB3D5] border-t-[#1565C0] mb-4"
                aria-hidden="true"
              />
              <p className="text-[#1565C0] font-medium">
                Loading your booking options...
              </p>
            </div>
          }
        >
          <BookingForm />
        </Suspense>

        {/* Helpful secondary navigation links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-[#2F4F6F]">
          <Link href="/services" className="btn-secondary px-6 py-2.5 text-xs sm:text-sm">
            Compare Services &amp; Prices
          </Link>
          <Link
            href="/contact"
            className="text-xs sm:text-sm font-medium text-[#1565C0] hover:text-[#0B2545] underline underline-offset-4 transition"
          >
            Need help? Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
