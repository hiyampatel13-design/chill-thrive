"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Poppins } from "next/font/google";

// Font setup
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

// Root Layout
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}

// Contact Page
export function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 px-6 py-20">

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a
          href="https://wa.me/919227025160"
          target="_blank"
          className="rounded-full bg-green-500 px-5 py-3 text-white shadow-lg hover:bg-green-600 transition"
        >
          WhatsApp
        </a>
        <a
          href="#contact-form"
          className="rounded-full bg-blue-500 px-5 py-3 text-white shadow-lg hover:bg-blue-600 transition"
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
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-800">
          Contact Us
        </h1>
        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
          We’d love to hear from you — reach out anytime.
        </p>
      </motion.section>

      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14">

        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-10 space-y-8"
        >
          <h2 className="text-2xl font-medium text-slate-800">Contact Details</h2>

          <div>
            <p className="text-sm text-slate-500">Phone</p>
            <p className="text-lg text-slate-700">+91 92270 25160</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Email</p>
            <p className="text-lg text-slate-700">chill.thrive.bookingss.99@gmail.com</p>
          </div>

          <div className="w-full h-64 rounded-2xl overflow-hidden border border-blue-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.9654778586173!2d72.7719262!3d21.153772099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04d71f6a8ac3b%3A0xb610c6ffed190bbe!2sChill%20thrive%20Ice%20bath!5e0!3m2!1sen!2sin!4v1768294754846!5m2!1sen!2sin"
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
          <h2 className="text-2xl font-medium text-slate-800 mb-8">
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
                <label className="block text-sm text-slate-600 mb-2">Name</label>
                <input
                  type="text"
                  required
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-600 mb-2">Phone</label>
                <input
                  type="tel"
                  required
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-600 mb-2">Message</label>
                <textarea
                  rows={4}
                  required
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-400 to-green-400 text-white py-3 rounded-2xl font-medium hover:opacity-90 transition"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </section>
    </main>
  );
}
