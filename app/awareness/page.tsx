"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

/* ---------------- VIDEO CIRCLE COMPONENT ---------------- */
function VideoCircle({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        entry.isIntersecting ? videoRef.current.play() : videoRef.current.pause();
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative w-[260px] h-[260px] rounded-full overflow-hidden 
                 border-4 border-blue-900 
                 shadow-[0_0_30px_rgba(30,58,138,0.25)]"
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
    </motion.div>
  );
}

/* ---------------- AWARENESS PAGE ---------------- */
export default function AwarenessPage() {
  return (
    <main className="min-h-screen bg-[#eef6ff] px-6 py-20 overflow-hidden relative">
      
      {/* Decorative curved line */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M200 250 C500 100, 900 400, 1200 250 C900 500, 600 700, 300 600"
            stroke="#1e3a8a"
            strokeWidth="2"
            opacity="0.25"
            fill="none"
          />
        </svg>
      </div>

      {/* Intro */}
      <section className="relative max-w-6xl mx-auto text-center mb-32">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl font-serif text-blue-950 mb-6"
        >
          Awareness
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-lg text-gray-600 max-w-3xl mx-auto"
        >
          From stress relief to recovery and rejuvenation, step into a space where
          healing meets harmony and mindful wellness becomes a way of life.
        </motion.p>
      </section>

      {/* Sections */}
      <section className="relative max-w-7xl mx-auto space-y-36">

        {/* Recovery */}
        <div className="flex flex-col md:flex-row items-center gap-16">
          <VideoCircle src="/awareness/1.mp4" />

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-3xl font-serif text-blue-950 mb-4">
              Recovery
            </h2>
            <p className="text-gray-600">
              Intentional recovery allows the body to heal naturally. Through guided
              therapies and mindful practices, we help restore balance, energy,
              and resilience.
            </p>
          </motion.div>
        </div>

        {/* Body */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-16">
          <VideoCircle src="/awareness/2.mp4" />

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-3xl font-serif text-blue-950 mb-4">
              Body
            </h2>
            <p className="text-gray-600">
              Physical wellness is built through awareness and consistency.
              Our approach supports circulation, muscle recovery, and long-term mobility.
            </p>
          </motion.div>
        </div>

        {/* Mind */}
        <div className="flex flex-col md:flex-row items-center gap-16">
          <VideoCircle src="/awareness/3.mp4" />

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <h2 className="text-3xl font-serif text-blue-950 mb-4">
              Mind
            </h2>
            <p className="text-gray-600">
              Mental clarity and emotional balance complete the wellness journey.
              We encourage calm, presence, and breath awareness for a more centered life.
            </p>
          </motion.div>
        </div>

      </section>
    </main>
  );
}
