<<<<<<< HEAD
import { Suspense } from "react"; // 1. Import Suspense
import BookingForm from "@/components/Reservationform";
=======
import BookingForm from "@/components/Bookingform";
>>>>>>> richa-changes

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-blue-50 px-4 py-16">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          Booking
        </h1>

<<<<<<< HEAD
        {/* 2. Wrap your Form component in Suspense */}
        <Suspense fallback={<div className="text-center p-4">Loading Form...</div>}>
          <BookingForm />
        </Suspense>
        
=======
        <BookingForm />
>>>>>>> richa-changes
      </div>
    </div>
  );
}

