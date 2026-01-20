import { Suspense } from "react";
import BookingForm from "@/components/Reservationform";

export default function BookPage() {
  return (
    <div className="min-h-screen bg-blue-50 px-4 py-16">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center mb-4 text-blue-900">
          Book Your Session
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Experience the ultimate recovery and wellness therapy.
        </p>

        {/* CRITICAL: Suspense is REQUIRED here because Reservationform uses useSearchParams(). 
          Without this, Vercel builds will fail with a "client-side deoptimization" error.
        */}
        <Suspense fallback={
          <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl shadow-md">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-blue-900 font-medium">Loading your booking options...</p>
          </div>
        }>
          <BookingForm />
        </Suspense>
        
      </div>
    </div>
  );
}