const testimonials = [
  {
    name: "Amit Patel",
    feedback:
      "The ice bath therapy helped me recover faster after workouts. Highly recommended!",
  },
  {
    name: "Riya Shah",
    feedback:
      "Amazing experience! The steam and jacuzzi combo was incredibly relaxing.",
  },
  {
    name: "Karan Mehta",
    feedback:
      "Professional staff and clean setup. Chill Thrive is now part of my weekly routine.",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-blue-50 px-4 py-16">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-center text-blue-900 mb-12">
          What Our Clients Say
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md"
            >
              <p className="text-gray-600 mb-4">“{t.feedback}”</p>
              <h3 className="font-semibold text-blue-800">{t.name}</h3>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
