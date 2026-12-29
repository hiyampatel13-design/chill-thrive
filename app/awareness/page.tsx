"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

type AwarenessSection = {
  id?: number | string;
  slug?: string;
  title: string;
  desc: string;
  video: string;
  poster?: string;
};

type AwarenessContent = {
  hero: {
    title: string;
    intro: string;
  };
  sections: AwarenessSection[];
};

const getVideoPoster = (section: AwarenessSection): string => {
  if (section.poster) return section.poster;
  const key = `${section.title} ${section.video}`.toLowerCase();
  if (key.includes("steam") || key.includes("heat") || key.includes("/2.mp4")) {
    return "/images/services/steam.jpg";
  }
  if (key.includes("jacuzzi") || key.includes("balance") || key.includes("mind") || key.includes("/3.mp4")) {
    return "/images/services/jacuzzi.jpg";
  }
  return "/images/services/icebath.jpg";
};

const FALLBACK_CONTENT: AwarenessContent = {
  hero: {
    title: "Chill Thrive Awareness",
    intro:
      "Discover how intentional cold exposure, heat therapy, and mindful recovery help restore balance to body and mind.",
  },
  sections: [
    {
      id: "cold-exposure",
      slug: "cold-exposure",
      title: "Cold Exposure",
      desc: "Guided ice bath immersion activates circulation, eases muscle soreness, and trains your nervous system to stay calm under stress.",
      video: "/awareness/1.mp4",
      poster: "/images/services/icebath.jpg",
    },
    {
      id: "heat-recovery",
      slug: "heat-recovery",
      title: "Heat & Steam Recovery",
      desc: "Warm hydrotherapy and steam sessions release tension, encourage deep detoxification, and prepare the body for restful recovery.",
      video: "/awareness/2.mp4",
      poster: "/images/services/steam.jpg",
    },
    {
      id: "mindful-balance",
      slug: "mindful-balance",
      title: "Mindful Balance",
      desc: "Pairing breathwork with contrast therapy turns recovery into a sustainable ritual for clarity, resilience, and everyday energy.",
      video: "/awareness/3.mp4",
      poster: "/images/services/jacuzzi.jpg",
    },
  ],
};

/* ---------------- VIDEO CIRCLE COMPONENT ---------------- */
function VideoCircle({ src, label, poster }: { src: string; label: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasError, setHasError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setHasError(false);
    const el = videoRef.current;
    if (!src || !el || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;
        if (entry.isIntersecting) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src, prefersReducedMotion]);

  // Safety check AFTER hooks to follow React Rules of Hooks
  if (!src || hasError) {
    return (
      <div
        className="relative w-64 h-64 sm:w-[300px] sm:h-[300px] md:w-[340px] md:h-[340px] rounded-full overflow-hidden 
                   border-[6px] border-white shadow-[0_24px_55px_-22px_rgba(11,37,69,0.28)] z-10 bg-[#EAF2FA] flex items-center justify-center text-center px-6 text-[#0B2545] text-sm shrink-0"
      >
        <span>{label}</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative w-64 h-64 sm:w-[300px] sm:h-[300px] md:w-[340px] md:h-[340px] rounded-full overflow-hidden 
                 border-[6px] border-white ring-1 ring-[#1565C0]/15 ring-offset-4 ring-offset-[#F4F9FE] shadow-[0_24px_55px_-22px_rgba(11,37,69,0.28)] z-10 bg-white shrink-0"
    >
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        controls={prefersReducedMotion}
        preload="none"
        poster={poster}
        aria-label={label}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
    </motion.div>
  );
}

/* ---------------- MAIN PAGE ---------------- */
export default function AwarenessPage() {
  const [content, setContent] = useState<AwarenessContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let active = true;

    const loadContent = async () => {
      try {
        const res = await fetch(`/api/awareness?t=${Date.now()}`, {
          cache: "no-store",
          headers: { Pragma: "no-cache" },
        });

        if (!res.ok) {
          throw new Error(`Awareness API returned ${res.status}`);
        }

        const data = await res.json();
        const hasValidSections =
          Array.isArray(data?.sections) && data.sections.length > 0;

        if (!active) return;

        if (!hasValidSections) {
          setContent(FALLBACK_CONTENT);
          setUsingFallback(true);
        } else {
          setContent({
            hero: {
              title: data.hero?.title || FALLBACK_CONTENT.hero.title,
              intro: data.hero?.intro || FALLBACK_CONTENT.hero.intro,
            },
            sections: data.sections,
          });
          setUsingFallback(false);
        }
      } catch (err) {
        console.error("Awareness Fetch Error:", err);
        if (!active) return;
        setContent(FALLBACK_CONTENT);
        setUsingFallback(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadContent();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <main
        className="min-h-screen flex flex-col items-center justify-center bg-[#E6F0FA] text-[#0B2545] px-6"
        role="status"
        aria-live="polite"
      >
        <div
          className="h-12 w-12 rounded-full border-4 border-[#7FB3D5] border-t-[#1565C0] animate-spin mb-4"
          aria-hidden="true"
        />
        <p className="text-lg">Loading Awareness Content...</p>
      </main>
    );
  }

  const sections = content?.sections ?? [];

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[#F4F9FE] via-[#EBF4FC] to-[#E6F0FA] px-4 sm:px-6 py-16 sm:py-20 lg:py-24 overflow-hidden text-[#1E3A5F]">
      {/* Subtle atmospheric icy-blue accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#D6EAF8]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 -right-28 h-80 w-80 rounded-full bg-[#AED6F1]/35 blur-3xl"
      />

      {/* 1. Header Section */}
      <section className="relative z-10 max-w-4xl mx-auto text-center mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 mb-5"
        >
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
          <span className="text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-[#1565C0]">
            Our Philosophy
          </span>
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-[0.05em] text-[#0B2545] mb-6 leading-[1.15]"
        >
          {content?.hero?.title || "Chill Thrive Awareness"}
        </motion.h1>

        <div
          className="mx-auto mb-6 h-px w-16 bg-gradient-to-r from-transparent via-[#1565C0] to-transparent"
          aria-hidden="true"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-base sm:text-lg text-[#2F4F6F] leading-[1.85] max-w-2xl mx-auto"
        >
          {content?.hero?.intro || "Explore the journey of recovery."}
        </motion.p>

        {usingFallback && (
          <p className="mt-6 inline-block rounded-full bg-white/85 border border-[#D6EAF8] px-4 py-2 text-xs text-[#2F4F6F] shadow-sm">
            Showing our core awareness journey while live updates reconnect.
          </p>
        )}
      </section>

      {/* 2. Timeline Section */}
      {sections.length === 0 ? (
        <div className="relative z-10 max-w-xl mx-auto bg-white/90 border border-[#D6EAF8] rounded-3xl shadow-lg p-10 text-center">
          <h2 className="text-2xl text-[#0B2545] mb-3 font-medium">
            Awareness Content Coming Soon
          </h2>
          <p className="text-[#2F4F6F] mb-6">
            Explore our recovery therapies while we prepare new awareness stories.
          </p>
          <Link
            href="/services"
            className="btn-primary"
          >
            Explore Services
          </Link>
        </div>
      ) : (
        <section className="relative z-10 max-w-6xl mx-auto">
          {/* The Central Fading Line (Visible only on Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#7FB3D5] to-transparent -translate-x-1/2"
          />

          <div className="space-y-20 md:space-y-28">
            {sections.map((section, index) => {
              const isEven = index % 2 === 0;
              const stepLabel = String(index + 1).padStart(2, "0");

              return (
                <div
                  key={section.id || index}
                  className="relative flex flex-col md:flex-row items-center justify-center gap-10 md:gap-0"
                >
                  {/* CENTER DOT */}
                  <div
                    aria-hidden="true"
                    className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-[#1565C0] rounded-full ring-4 ring-white shadow-md z-20"
                  />

                  {/* TEXT BLOCK (always first on mobile; alternates left/right on desktop) */}
                  <div
                    className={`flex-1 flex justify-center order-1 ${
                      isEven
                        ? "md:order-1 md:justify-end md:pr-16"
                        : "md:order-2 md:justify-start md:pl-16"
                    }`}
                  >
                    <TextBlock title={section.title} desc={section.desc} step={stepLabel} />
                  </div>

                  {/* VIDEO CIRCLE (always second on mobile; alternates right/left on desktop) */}
                  <div
                    className={`flex-1 flex justify-center order-2 ${
                      isEven
                        ? "md:order-2 md:justify-start md:pl-16"
                        : "md:order-1 md:justify-end md:pr-16"
                    }`}
                  >
                    <VideoCircle
                      src={section.video}
                      label={section.title}
                      poster={getVideoPoster(section)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Bottom Call to Action */}
      <div className="relative z-10 text-center mt-24 pt-10 border-t border-[#D6EAF8]/80 max-w-3xl mx-auto space-y-5">
        <p className="text-[#2F4F6F] text-xs font-medium tracking-[0.26em] uppercase">
          Start your journey today
        </p>
        <Link
          href="/services"
          className="btn-primary px-8"
        >
          Explore Our Services
        </Link>
      </div>
    </main>
  );
}

/* --- Helper Component for Text --- */
function TextBlock({ title, desc, step }: { title: string; desc: string; step: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="max-w-md w-full text-center"
    >
      <span className="inline-block text-[11px] font-semibold tracking-[0.28em] text-[#1565C0]/80 mb-2 tabular-nums">
        {step}
      </span>

      <h2 className="text-3xl sm:text-4xl font-light tracking-[0.02em] text-[#0B2545] mb-5">
        {title}
      </h2>

      <div className="mx-auto mb-5 h-px w-12 bg-[#7FB3D5]" aria-hidden="true" />

      <p className="text-[#2F4F6F] text-base sm:text-lg leading-[1.85] text-center">
        {desc}
      </p>
    </motion.div>
  );
}