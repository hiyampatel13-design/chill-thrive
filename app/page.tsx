"use client";

import Image from "next/image";
<<<<<<< HEAD
import { motion } from "framer-motion";

import Footer from "@/components/ui/footer";

export default function HomePage() {
  return (
    <>
      
      <main className="min-h-screen bg-[#EAF2FA] text-[#0B2545]">
        {/* ================= HERO ================= */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Video */}
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B2545]/80 via-[#133B5C]/50 to-[#0B2545]/90" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 text-center px-6 max-w-4xl text-white"
          >
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-full shadow-2xl">
                <Image
                  src="/images/logo.jpeg"
                  alt="Chill Thrive Logo"
                  width={90}
                  height={90}
                  className="rounded-full filter brightness-110 contrast-105 saturate-110 hue-rotate-[190deg]"
                />
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-semibold tracking-wide mb-4">
              Chill Thrive
            </h1>

            <p className="text-xl italic text-[#D6EAF8] mb-3">
              Where Recovery Meets Resilience
            </p>

            <p className="text-lg mb-8 text-[#EAF2FA]">
              Premium cold therapy & recovery experiences designed to restore balance and strength.
            </p>

            <a
              href="/services1"
              className="inline-flex items-center gap-3 bg-[#7FB3D5] text-[#0B2545] px-10 py-4 rounded-full font-medium shadow-xl hover:scale-105 hover:bg-[#A9CCE3] transition-all duration-300"
            >
              Explore Our Services →
            </a>
          </motion.div>
        </section>

        {/* ================= STATS ================= */}
        <section className="py-20 bg-white">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
            className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center"
          >
            <Stat number="10,000+" label="Recovery Sessions Completed" />
            <Stat number="50+" label="Certified Wellness Experts" />
            <Stat number="98%" label="Client Satisfaction Rate" />
          </motion.div>
        </section>

        {/* ================= ABOUT ================= */}
        <section className="py-20 px-6 bg-[#EAF2FA]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl mb-6">Designed for Deep Recovery</h2>
            <p className="text-lg text-[#133B5C] leading-relaxed">
              Chill Thrive blends evidence-based cold therapy with mindful recovery
              practices in a calm, premium environment. Every experience is built
              to reset your nervous system and elevate performance.
            </p>
          </motion.div>
        </section>

        {/* ================= SERVICES ================= */}
        <section className="py-20 bg-gradient-to-b from-white to-[#EAF2FA]">
          <EnhancedServices />
        </section>
      </main>
      <Footer border />
    </>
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
      <h3 className="text-5xl font-semibold text-[#0B2545]">{number}</h3>
      <p className="text-[#133B5C] text-lg">{label}</p>
    </motion.div>
  );
}

/* ================= SERVICES COMPONENT ================= */
function EnhancedServices() {
  const services = [
    { title: "Ice Bath Therapy", image: "/images/services/icebath.jpg" },
    { title: "Contrast Therapy", image: "/images/services/contrast.jpg" },
    { title: "Breathwork Sessions", image: "/images/services/breathwork.jpg" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl text-center mb-12"
      >
        Our Signature Services
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.a
            key={index}
            href="/services1"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative h-80 rounded-3xl overflow-hidden shadow-xl"
          >
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/85 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-2xl mb-2">{service.title}</h3>
              <span className="text-sm opacity-90">Explore →</span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
=======
import ServicesPreview from "@/components/services-preview";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-blue-900">

      {/* ================= HERO SECTION WITH VIDEO ================= */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-blue-900/40" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-3xl px-6 text-white">

          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Image
              src="/images/gallery/logo.jpeg"
              alt="Chill Thrive Logo"
              width={90}
              height={90}
              className="rounded-full"
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to Chill Thrive
          </h1>

          <p className="text-lg md:text-xl italic mb-2">
            “Where Recovery Meets Resilience.”
          </p>

          <p className="text-lg md:text-xl mb-6">
            Rejuvenate your body. Reset your mind.
          </p>

          {/* CTA Button */}
          <a
            href="/services1"
            className="inline-block bg-white text-blue-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-blue-100 transition"
          >
            Explore Services
          </a>
        </div>
      </section>
      {/* ============================================================ */}


      {/* ================= ABOUT US SECTION ================= */}
      <section className="py-16 px-6 bg-gradient-to-b from-white to-blue-50 text-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">
          About Us
        </h2>

        <p className="max-w-2xl mx-auto text-lg text-blue-800 leading-relaxed">
          At Chill Thrive, we combine science and wellness to help you recover
          faster, build resilience, and restore balance. Our mission is to
          provide safe, effective cold therapy experiences that rejuvenate both
          body and mind. With a calm and premium environment, we aim to make
          recovery accessible, trusted, and transformative.
        </p>
      </section>
      {/* =================================================== */}


      {/* ================= SERVICES PREVIEW ================= */}
      <ServicesPreview />
      {/* =================================================== */}

    </main>
>>>>>>> richa-changes
  );
}
