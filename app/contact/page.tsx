"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#F4F9FE] via-[#EBF4FC] to-[#E6F0FA] px-4 sm:px-6 pt-16 sm:pt-20 lg:pt-24 pb-28 sm:pb-24 text-[#1E3A5F]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#D6EAF8]/55 blur-3xl"
      />

      {/* Floating Buttons */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2 sm:gap-2.5">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1565C0] px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg hover:bg-[#0B2545] transition"
        >
          <MessageCircle size={15} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href="#contact-form"
          className="inline-flex items-center justify-center rounded-full bg-[#133B5C] px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg hover:bg-[#0B2545] transition"
        >
          Contact Us
        </a>
      </div>

      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 max-w-4xl mx-auto text-center mb-14 md:mb-16"
      >
        <div className="inline-flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
          <span className="ct-eyebrow">Chill Thrive</span>
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
        </div>
        <h1 className="ct-h1">
          Get in Touch
        </h1>
        <div className="ct-divider my-6" aria-hidden="true" />
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#2F4F6F] leading-[1.85]">
          Begin your wellness journey with calm, clarity, and connection.
        </p>
      </motion.section>

      <section className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12">

        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white/85 backdrop-blur rounded-3xl shadow-[0_20px_50px_-28px_rgba(11,37,69,0.18)] border border-[#D6EAF8] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6"
        >
          <div>
            <h2 className="text-2xl font-medium text-[#0B2545] mb-5">Contact Details</h2>

            <div className="divide-y divide-[#E6F0FA]">
              <div className="flex items-start gap-3.5 pb-4">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2FA] text-[#1565C0] flex items-center justify-center shrink-0">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#3B5A7A]">Phone</p>
                  <a
                    href="tel:+919876543210"
                    className="text-base sm:text-lg font-medium text-[#0B2545] hover:text-[#1565C0] transition"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 py-4">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2FA] text-[#1565C0] flex items-center justify-center shrink-0">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#3B5A7A]">Email</p>
                  <a
                    href="mailto:hello@chillthrive.com"
                    className="text-base sm:text-lg font-medium text-[#0B2545] hover:text-[#1565C0] transition break-all"
                  >
                    hello@chillthrive.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2FA] text-[#1565C0] flex items-center justify-center shrink-0">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#3B5A7A]">Address</p>
                  <p className="text-base sm:text-lg text-[#0B2545]">
                    Chill Thrive Ice Bath &amp; Wellness,<br />
                    Surat, Gujarat, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-64 rounded-2xl overflow-hidden p-1.5 bg-[#EAF2FA] border border-[#D6EAF8]">
            <iframe
              src="https://www.google.com/maps?q=Surat%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed"
              title="Chill Thrive location map - Surat, Gujarat"
              className="w-full h-full border-0 rounded-xl"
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
          className="scroll-mt-24 bg-white/85 backdrop-blur rounded-3xl shadow-xl border border-[#D6EAF8] p-6 sm:p-8 lg:p-10"
        >
          <h2 className="text-2xl font-medium text-[#0B2545] mb-6 sm:mb-8">
            Send Us a Message
          </h2>

          {sent ? (
            <div
              className="rounded-2xl bg-green-50 border border-green-200 p-8 text-center space-y-4"
              role="status"
              aria-live="polite"
            >
              <CheckCircle2
                size={40}
                aria-hidden="true"
                className="mx-auto text-green-600"
              />
              <p className="text-green-800 font-semibold text-lg">
                Thank you ✨ We’ll get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="btn-secondary px-6 py-2.5 text-sm"
              >
                Send Another Message
              </button>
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
                <label htmlFor="contact-name" className="block text-sm font-medium mb-2 text-[#2F4F6F]">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="ct-input"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium mb-2 text-[#2F4F6F]">Phone</label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  className="ct-input"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium mb-2 text-[#2F4F6F]">Message</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  className="ct-input"
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-3.5"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </section>

      {/* Wellness Programs Section */}
      <section className="relative z-10 mt-16 md:mt-24 px-0">
        <div className="max-w-4xl mx-auto ct-card p-8 sm:p-12 text-center space-y-5">
          <h2 className="ct-h2 uppercase">
            Wellness Programs
          </h2>
          <div className="ct-divider" aria-hidden="true" />
          <p className="text-xl italic text-[#2F4F6F]">
            Restore, Revitalise, <span className="text-[#1565C0] font-semibold">Re-tune.</span>
          </p>
          <p className="text-base sm:text-lg leading-[1.85] text-[#2F4F6F] max-w-2xl mx-auto">
            Designed for your unique needs, our 7-day programs combine Ayurvedic wisdom and modern therapies to help you rebalance and recharge.
          </p>
        </div>
      </section>
    </main>
  );
}
