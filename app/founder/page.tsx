"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function FounderPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#F4F9FE] via-[#EBF4FC] to-[#E6F0FA] text-[#1E3A5F]">
      {/* Subtle atmospheric icy-blue accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-[#D6EAF8]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] -left-32 h-80 w-80 rounded-full bg-[#AED6F1]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 -right-32 h-96 w-96 rounded-full bg-[#D6EAF8]/45 blur-3xl"
      />

      {/* ================= 1. EDITORIAL OPENING ================= */}
      <section className="relative z-10 px-4 sm:px-6 pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.32em] text-[#1565C0]">
              Chill Thrive
            </span>
            <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-[0.06em] uppercase text-[#0B2545] leading-[1.15]">
            Meet Our Founder
          </h1>

          <div
            className="mx-auto my-6 h-px w-16 bg-gradient-to-r from-transparent via-[#1565C0] to-transparent"
            aria-hidden="true"
          />

          <h2 className="text-sm sm:text-base font-medium uppercase tracking-[0.28em] text-[#1565C0]">
            Viraansh Patel
          </h2>
        </motion.div>
      </section>

      {/* ================= 2. PROMINENT FOUNDER PORTRAIT ================= */}
      <section className="relative z-10 px-4 sm:px-6 pb-12 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <div className="relative isolate w-full max-w-md sm:max-w-lg lg:max-w-xl">
            {/* Soft icy-blue ambient halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 bg-gradient-to-tr from-[#D6EAF8]/80 via-[#EAF2FA] to-[#AED6F1]/50 rounded-t-[12rem] rounded-b-3xl blur-2xl -z-10"
            />
            {/* Delicate offset architectural hairline frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-t-[11rem] rounded-b-3xl border border-[#1565C0]/20 -z-10"
            />

            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-t-[11rem] rounded-b-3xl bg-white p-2 sm:p-2.5 shadow-[0_28px_60px_-24px_rgba(11,37,69,0.28)] ring-1 ring-white/80">
              <div className="relative w-full h-full overflow-hidden rounded-t-[10.4rem] rounded-b-[1.125rem] bg-[#E6F0FA]">
                <Image
                  src="/images/gallery/neww.jpg"
                  alt="Viraansh Patel, Founder of Chill Thrive"
                  fill
                  priority
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 512px, 576px"
                  className="object-cover object-[40%_22%]"
                />
              </div>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-center gap-3 text-center">
            <span className="h-px w-8 bg-[#1565C0]/35" aria-hidden="true" />
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#2F4F6F]">
              Viraansh Patel
            </p>
            <span className="h-px w-8 bg-[#1565C0]/35" aria-hidden="true" />
          </div>
        </motion.div>
      </section>

      {/* ================= 3. FOUNDER STORY & QUOTE ================= */}
      <section className="relative z-10 px-4 sm:px-6 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="max-w-4xl mx-auto bg-white/85 backdrop-blur-sm rounded-[2rem] border border-white shadow-[0_24px_60px_-28px_rgba(11,37,69,0.18)] p-7 sm:p-10 md:p-14"
        >
          <div className="max-w-3xl mx-auto space-y-6 text-base sm:text-[1.08rem] leading-[1.9] text-[#2F4F6F]">
            <p>
              Chill Thrive was born from a vision to make{" "}
              <strong className="font-semibold text-[#0B2545]">
                recovery accessible, science-backed, and transformative
              </strong>
              . Inspired by the power of cold therapy and holistic practices,
              Viraansh Patel created a sanctuary where modern recovery techniques
              meet timeless wellness traditions.
            </p>

            <div className="mx-auto h-px w-14 bg-[#D6EAF8]" aria-hidden="true" />

            <p>
              At Chill Thrive, we believe that{" "}
              <strong className="font-semibold text-[#0B2545]">
                ice plunge baths, steam recovery, and mindful rituals
              </strong>{" "}
              are not luxuries but essential tools to help the body and mind
              reset. Just as music needs pauses to create harmony, your body
              needs moments of stillness and resilience to perform at its best.
            </p>

            <div className="mx-auto h-px w-14 bg-[#D6EAF8]" aria-hidden="true" />

            <p>
              Rooted in the philosophy that recovery fuels performance, our
              founder combines{" "}
              <strong className="font-semibold text-[#0B2545]">
                ancient wisdom with modern therapies
              </strong>{" "}
              to help individuals rebalance, recharge, and thrive in today’s
              fast-paced world.
            </p>
          </div>

          {/* Editorial Pull-Quote */}
          <blockquote className="max-w-2xl mx-auto mt-10 sm:mt-12 border-y border-[#1565C0]/20 py-7 sm:py-8 text-center">
            <Quote
              size={24}
              aria-hidden="true"
              className="mx-auto mb-3 text-[#7FB3D5]"
            />
            <p className="text-xl sm:text-2xl font-light italic leading-relaxed tracking-wide text-[#0B2545]">
              “Recovery is not a luxury — it’s a necessity.”
            </p>
          </blockquote>
        </motion.div>
      </section>

      {/* ================= 4. OUR VISION ================= */}
      <section className="relative z-10 px-4 sm:px-6 pb-20 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="relative max-w-4xl mx-auto overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B2545] via-[#133B5C] to-[#0E2F4F] px-6 py-14 sm:px-12 sm:py-16 md:px-16 md:py-20 text-center text-white shadow-[0_32px_70px_-30px_rgba(11,37,69,0.5)] border border-white/10"
        >
          {/* Delicate ambient rings echoing stillness & calm */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#7FB3D5]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-6 rounded-[1.5rem] border border-white/10"
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#7FB3D5]/55" aria-hidden="true" />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-light uppercase tracking-[0.14em] text-white">
                Our Vision
              </h2>
              <span className="h-px w-8 bg-[#7FB3D5]/55" aria-hidden="true" />
            </div>

            <p className="text-base sm:text-lg md:text-[1.15rem] font-light leading-[1.95] text-[#EAF2FA]">
              Chill Thrive is more than a wellness space — it’s a movement to
              bring{" "}
              <strong className="font-semibold text-white">
                balance, clarity, and resilience
              </strong>{" "}
              into everyday life. Through structured recovery programs, guided
              ice baths, and holistic therapies, we empower individuals to
              embrace wellness as a way of living.
            </p>

            <div
              className="mx-auto pt-2 h-1 w-20 rounded-full bg-gradient-to-r from-[#7FB3D5] via-[#D6EAF8] to-[#7FB3D5]"
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </section>
    </main>
  );
}
