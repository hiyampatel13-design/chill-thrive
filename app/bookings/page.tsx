import BookingForm from "@/components/Bookingform";

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-blue-50 px-4 py-16">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          Booking
        </h1>

        <BookingForm />
      </div>
    </div>
  );
}

