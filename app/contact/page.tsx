"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#E6F0FA] px-6 py-20 font-serif text-[#1E3A5F]">

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          className="rounded-full bg-[#1565C0] px-5 py-3 text-white shadow-lg hover:bg-[#2F4F6F] transition"
        >
          WhatsApp
        </a>
        <a
          href="#contact-form"
          className="rounded-full bg-[#A7D3F2] px-5 py-3 text-white shadow-lg hover:bg-[#90C6EB] transition"
        >
          Contact Us
        </a>
      </div>

      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto text-center mb-20"
      >
        <h1 className="text-4xl md:text-5xl font-semibold tracking-wide uppercase">
          Get in Touch
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-[#2F4F6F]">
          Begin your wellness journey with calm, clarity, and connection.
        </p>
        <div className="w-20 h-1 bg-[#1565C0] mx-auto mt-6 rounded-full"></div>
      </motion.section>

      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14">

        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-10 space-y-8"
        >
          <h2 className="text-2xl font-medium">Contact Details</h2>

          <div>
            <p className="text-sm text-[#3B5A7A]">Phone</p>
            <p className="text-lg">+91 98765 43210</p>
          </div>

          <div>
            <p className="text-sm text-[#3B5A7A]">Email</p>
            <p className="text-lg">hello@chillthrive.com</p>
          </div>

          <div>
            <p className="text-sm text-[#3B5A7A]">Address</p>
            <p className="text-lg">
              Chill Thrive Ice Bath & Wellness,<br />
              Surat, Gujarat, India
            </p>
          </div>

          <div className="w-full h-64 rounded-2xl overflow-hidden border border-blue-100">
            <iframe
              src="https://www.google.com/maps?q=Surat%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            ></iframe>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          id="contact-form"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-10"
        >
          <h2 className="text-2xl font-medium mb-8">
            Send Us a Message
          </h2>

          {sent ? (
            <div className="text-center text-green-600 font-medium text-lg">
              Thank you ✨ We’ll get back to you shortly.
            </div>
          ) : (
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div>
                <label className="block text-sm mb-2 text-[#3B5A7A]">Name</label>
                <input
                  type="text"
                  required
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A7D3F2]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-[#3B5A7A]">Phone</label>
                <input
                  type="tel"
                  required
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A7D3F2]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-[#3B5A7A]">Message</label>
                <textarea
                  rows={4}
                  required
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#A7D3F2]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#A7D3F2] text-white py-3 rounded-2xl font-medium hover:bg-[#90C6EB] transition"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </section>

      {/* Wellness Programs Section */}
      <section className="mt-32 bg-[#E6F0FA] text-[#1E3A5F] py-20 px-6 font-serif">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-wide uppercase">
            Wellness Programs
          </h2>
          <p className="text-xl italic text-[#2F4F6F]">
            Restore, Revitalise, <span className="text-[#1565C0] font-semibold">Re-tune.</span>
          </p>
          <p className="text-lg leading-relaxed text-[#3B5A7A] max-w-2xl mx-auto">
            Designed for your unique needs, our 7-day programs combine Ayurvedic wisdom and modern therapies to help you rebalance and recharge.
          </p>
          <div className="w-20 h-1 bg-[#1565C0] mx-auto mt-6 rounded-full"></div>
        </div>
      </section>
    </main>
  );
}
