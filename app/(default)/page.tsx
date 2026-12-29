"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ExpertSection from "@/components/ExperrtSection";
import Link from "next/link";

/* ================= HOME PAGE ================= */
export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#E6F0FA] text-[#1E3A5F]">

      {/* ================= HERO ================= */}
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden py-16">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/11.jpg"
          aria-hidden="true"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-[#0B2545]/80 via-[#133B5C]/60 to-[#0B2545]/90" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6 max-w-4xl text-white"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-white/95 backdrop-blur-md p-2.5 rounded-full shadow-2xl ring-2 ring-[#7FB3D5]/50">
              <Image
                src="/images/logo.jpeg"
                alt="Chill Thrive Logo"
                width={90}
                height={90}
                priority
                className="rounded-full object-contain"
              />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-4 bg-gradient-to-r from-[#EAF2FA] via-[#A9CCE3] to-[#7FB3D5] bg-clip-text text-transparent uppercase tracking-wide">
            Chill Thrive
          </h1>

          <p className="text-xl italic text-[#D6EAF8] mb-3">
            Where Recovery Meets Resilience
          </p>

          <p className="text-lg mb-8 text-[#EAF2FA]">
            Premium cold therapy & recovery experiences designed to restore balance and strength.
          </p>

          <Link
            href="/services"
            className="inline-flex items-center gap-3 bg-[#7FB3D5] text-[#0B2545] px-10 py-4 rounded-full font-medium shadow-xl hover:scale-105 hover:bg-[#A9CCE3] transition-all duration-300"
          >
            Explore Our Services →
          </Link>
        </motion.div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-[#F4F9FE] border-b border-[#E6F0FA]">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.2 }}
          className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-[#D6EAF8] text-center"
        >
          <Stat number="10,000+" label="Recovery Sessions Completed" />
          <Stat number="50+" label="Certified Wellness Experts" />
          <Stat number="98%" label="Client Satisfaction Rate" />
        </motion.div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="py-24 bg-gradient-to-b from-white to-[#E6F0FA]">
        <ServicesSection />
      </section>

      {/* ================= EXPERTS ================= */}
      <section className="bg-white">
        <ExpertSection />
      </section>
    </main>
  );
}

/* ================= STATS COMPONENT ================= */
function Stat({ number, label }: { number: string; label: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6 }}
      className="space-y-3"
    >
      <h3 className="text-4xl sm:text-5xl font-light tracking-tight text-[#1565C0] tabular-nums">{number}</h3>
      <p className="text-[#2F4F6F] text-sm sm:text-base">{label}</p>
    </motion.div>
  );
}

/* ================= SERVICES SECTION ================= */
function ServicesSection() {
  const services = [
    { title: "Ice Bath Therapy", image: "/images/services/icebath.jpg" },
    { title: "Jacuzzi Therapy", image: "/images/services/jacuzzi.jpg" },
    { title: "Steam Bath", image: "/images/services/steam.jpg" },
    { title: "Combo Therapy", image: "/images/services/combo.png" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
          <span className="ct-eyebrow">Chill Thrive</span>
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
        </div>
        <h2 className="ct-h2 uppercase">
          Our Signature Services
        </h2>
        <div className="ct-divider mt-5" aria-hidden="true" />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative group rounded-3xl overflow-hidden shadow-[0_20px_50px_-24px_rgba(11,37,69,0.3)] hover:shadow-[0_28px_60px_-24px_rgba(11,37,69,0.4)] transition-shadow duration-500 h-[420px] bg-[#133B5C]"
          >
            <Link href="/services" className="block relative w-full h-full">
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/90 via-[#133B5C]/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl text-white font-semibold">
                  {service.title}
                </h3>
                <p className="text-sm text-[#D6EAF8] mt-1">Explore →</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
