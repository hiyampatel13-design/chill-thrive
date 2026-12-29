"use client";

import Image from "next/image";
import { Quote } from "lucide-react";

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
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#F4F9FE] via-[#EBF4FC] to-[#E6F0FA] px-4 sm:px-6 pt-16 sm:pt-20 lg:pt-24 pb-20 text-[#1E3A5F]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#D6EAF8]/55 blur-3xl"
      />
      
      {/* Header */}
      <section className="relative z-10 max-w-4xl mx-auto mb-16 md:mb-20 text-center">
        <div className="inline-flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
          <span className="ct-eyebrow">Chill Thrive</span>
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
        </div>
        <h1 className="ct-h1">
          Testimonials
        </h1>
        <div className="ct-divider my-6" aria-hidden="true" />
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#2F4F6F] leading-[1.85]">
          Gentle words from those who’ve experienced calm, clarity, and care at Chill Thrive.
        </p>
      </section>

      {/* Testimonials Grid */}
      <section className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-10">
        {testimonials.map((item, index) => (
          <div key={index} className="group relative isolate h-full text-center">
            {/* Organic background shape */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#D6EAF8] to-[#AED6F1]/70 rounded-[55%_45%_60%_40%/50%_60%_40%_50%] blur-md -z-10 transition-transform duration-700 group-hover:rotate-6" />

            <div className="h-full flex flex-col justify-between bg-white/90 backdrop-blur rounded-3xl shadow-[0_20px_50px_-28px_rgba(11,37,69,0.18)] border border-[#D6EAF8] p-6 lg:p-8">
              <div>
                <div className="w-24 h-24 lg:w-28 lg:h-28 mx-auto mb-5 overflow-hidden rounded-full ring-4 ring-white shadow-md bg-[#E6F0FA]">
                  <Image
                    src={item.image}
                    alt={`${item.name}, Chill Thrive guest`}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>

                <Quote
                  size={24}
                  aria-hidden="true"
                  className="mx-auto mb-3 text-[#7FB3D5]"
                />

                <p className="text-[#2F4F6F] italic leading-[1.85]">
                  “{item.feedback}”
                </p>
              </div>

              <p className="mt-6 pt-4 border-t border-[#E6F0FA] text-xs font-semibold uppercase tracking-[0.2em] text-[#1565C0]">
                {item.name}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Feedback Section */}
      <section className="max-w-3xl mx-auto mt-20 md:mt-28">
        <div className="bg-white/90 backdrop-blur rounded-3xl shadow-xl border border-[#D6EAF8] p-6 sm:p-10 md:p-12 text-center">
          <h2 className="ct-h2 uppercase">
            Share Your Experience
          </h2>
          <p className="mt-3 text-[#2F4F6F] leading-relaxed">
            Your words help us grow and guide others on their wellness journey.
          </p>

          <form className="mt-8 sm:mt-10 space-y-6 text-left">
            <div>
              <label htmlFor="testimonial-name" className="block text-sm font-medium mb-2 text-[#2F4F6F]">
                Your Name
              </label>
              <input
                id="testimonial-name"
                type="text"
                placeholder="Your Name"
                className="ct-input px-5 py-3.5"
              />
            </div>

            <div>
              <label htmlFor="testimonial-feedback" className="block text-sm font-medium mb-2 text-[#2F4F6F]">
                Your Feedback
              </label>
              <textarea
                id="testimonial-feedback"
                rows={4}
                placeholder="Your Feedback"
                className="ct-input px-5 py-3.5"
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full py-3.5"
            >
              Submit Feedback
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
