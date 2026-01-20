"use client";

import Image from "next/image";

const testimonials = [
  {
    name: "Harsh Mehta",
    feedback:
      "The experience at Chill Thrive was deeply calming. The ice bath session helped me reset both mentally and physically.",
    image: "/images/gallery/p1.jpg",
  },
  {
    name: "Mrunal Panchal",
    feedback:
      "From the ambience to the guidance, everything felt intentional and healing. Highly recommend for anyone seeking balance.",
    image: "/images/gallery/p1.jpg",
  },
  {
    name: "Palak Tiwari",
    feedback:
      "I walked out feeling lighter, calmer, and more grounded. Chill Thrive truly lives up to its name.",
    image: "/images/gallery/p1.jpg",
  },
];

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-[#E6F0FA] px-6 py-24 font-serif text-[#1E3A5F]">
      
      {/* Header */}
      <section className="max-w-6xl mx-auto mb-24 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold tracking-wide uppercase">
          Testimonials
        </h1>
        <p className="mt-4 max-w-xl mx-auto text-lg text-[#2F4F6F] leading-relaxed">
          Gentle words from those who’ve experienced calm, clarity, and care at Chill Thrive.
        </p>
        <div className="w-20 h-1 bg-[#1565C0] mx-auto mt-6 rounded-full"></div>
      </section>

      {/* Testimonials Grid */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        {testimonials.map((item, index) => (
          <div key={index} className="relative text-center">
            {/* Organic background shape */}
            <div className="absolute -inset-6 bg-gradient-to-tr from-blue-100 to-blue-200 rounded-[55%_45%_60%_40%/50%_60%_40%_50%] blur-md -z-10 transition-transform duration-700 group-hover:rotate-6" />

            <div className="bg-white/90 backdrop-blur rounded-[40px] shadow-xl p-8">
              <div className="w-28 h-28 mx-auto mb-6 overflow-hidden rounded-full border-4 border-[#1565C0]">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-[#2F4F6F] italic leading-relaxed">
                “{item.feedback}”
              </p>

              <p className="mt-6 font-medium text-[#1565C0] tracking-wide">
                {item.name}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Feedback Section */}
      <section className="max-w-3xl mx-auto mt-32">
        <div className="bg-white/90 backdrop-blur rounded-[48px] shadow-xl p-12 text-center">
          <h2 className="text-3xl font-semibold text-[#1E3A5F] uppercase">
            Share Your Experience
          </h2>
          <p className="mt-3 text-[#2F4F6F]">
            Your words help us grow and guide others on their wellness journey.
          </p>

          <form className="mt-10 space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-2xl border border-slate-300 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#A7D3F2]"
            />

            <textarea
              rows={4}
              placeholder="Your Feedback"
              className="w-full rounded-2xl border border-slate-300 px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#A7D3F2]"
            />

            <button
              type="submit"
              className="w-full bg-[#A7D3F2] text-white py-4 rounded-2xl font-medium hover:bg-[#90C6EB] transition"
            >
              Submit Feedback
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
