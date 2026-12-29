"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Snowflake,
  Waves,
  Flame,
  Layers,
  Clock,
  Check,
  ArrowDownUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export type ComparisonItem = {
  id: number | string;
  title: string;
  description: string;
  duration: string;
  price: number;
  original_price?: number;
  benefits: string[];
  badge?: string;
  image?: string;
  imageAlt?: string;
  isCombo: boolean;
};

type FilterMode = "all" | "single" | "combo";

function TherapyTypeIcon({ item }: { item: ComparisonItem }) {
  const title = item.title.toLowerCase();
  if (item.isCombo) {
    return <Layers size={14} aria-hidden="true" />;
  }
  if (title.includes("ice")) {
    return <Snowflake size={14} aria-hidden="true" />;
  }
  if (title.includes("jacuzzi")) {
    return <Waves size={14} aria-hidden="true" />;
  }
  if (title.includes("steam")) {
    return <Flame size={14} aria-hidden="true" />;
  }
  return <Sparkles size={14} aria-hidden="true" />;
}

export default function TherapyComparison({ items }: { items: ComparisonItem[] }) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const [showFloatingShortcut, setShowFloatingShortcut] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Track scroll position for floating quick-access pill
  useEffect(() => {
    const onScroll = () => {
      setShowFloatingShortcut(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hide floating shortcut once the comparison section itself is visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsSectionVisible(entry.isIntersecting),
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!items.length) return null;

  const singleCount = items.filter((item) => !item.isCombo).length;
  const comboCount = items.filter((item) => item.isCombo).length;
  const hasSingles = singleCount > 0;
  const hasCombos = comboCount > 0;

  const visibleItems = items.filter((item) => {
    if (filter === "single") return !item.isCombo;
    if (filter === "combo") return item.isCombo;
    return true;
  });

  const filters: { id: FilterMode; label: string; count: number; icon: React.ReactNode }[] = [
    {
      id: "all",
      label: "All Options",
      count: items.length,
      icon: <ArrowDownUp size={15} aria-hidden="true" />,
    },
    {
      id: "single",
      label: "Individual Therapies",
      count: singleCount,
      icon: <Snowflake size={15} aria-hidden="true" />,
    },
    {
      id: "combo",
      label: "Combo Packages",
      count: comboCount,
      icon: <Layers size={15} aria-hidden="true" />,
    },
  ];

  const scrollToComparison = () => {
    const target = sectionRef.current ?? document.getElementById("therapy-comparison");
    if (!target) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  };

  const renderPrice = (item: ComparisonItem, mobile = false) => {
    const savings =
      item.original_price && item.original_price > item.price
        ? item.original_price - item.price
        : 0;

    return (
      <div className={mobile ? "flex flex-col" : "flex flex-col items-start"}>
        <div className="flex items-baseline gap-2">
          <span
            className={`${
              mobile ? "text-2xl" : "text-xl"
            } font-bold tracking-tight text-[#1565C0]`}
          >
            ₹{item.price}
          </span>
          {item.original_price && (
            <span className="text-xs sm:text-sm text-gray-500 line-through">
              ₹{item.original_price}
            </span>
          )}
        </div>
        {savings > 0 && (
          <span className="mt-1 inline-block text-[11px] font-semibold text-[#0B2545] bg-[#D6EAF8] px-2 py-0.5 rounded-full">
            Save ₹{savings}
          </span>
        )}
      </div>
    );
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="therapy-comparison"
        aria-labelledby="therapy-comparison-heading"
        className="scroll-mt-24 relative mt-16 md:mt-24 rounded-[2rem] overflow-hidden bg-gradient-to-b from-white/80 via-[#F4F9FE]/95 to-[#E6F0FA]/70 border border-white shadow-[0_24px_60px_-24px_rgba(21,101,192,0.22)] px-4 py-12 sm:px-6 md:py-16 lg:px-10"
      >
        {/* Subtle decorative icy-blue ambient accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#D6EAF8]/60 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#AED6F1]/40 blur-3xl"
        />

        <div className="relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10 md:mb-12"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F0FA] border border-[#D6EAF8] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1565C0] mb-4">
              <ArrowDownUp size={13} aria-hidden="true" />
              Side-by-Side Overview
            </span>
            <h2
              id="therapy-comparison-heading"
              className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B2545] mb-3"
            >
              Compare Therapies &amp; Packages
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#2F4F6F] max-w-2xl mx-auto leading-relaxed">
              Review durations, included focus areas, and pricing together to choose the right session for your routine.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-[#1565C0] to-[#7FB3D5] mx-auto mt-6 rounded-full" />
          </motion.div>

          {/* Interactive Filter Pills */}
          {hasSingles && hasCombos && (
            <div
              className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-9"
              role="tablist"
              aria-label="Filter therapies for comparison"
            >
              {filters.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? "text-white"
                        : "bg-white/90 text-[#1E3A5F] border border-[#D6EAF8] hover:bg-[#EAF2FA] hover:border-[#7FB3D5]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="comparisonFilterPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#1565C0] shadow-md -z-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      {tab.icon}
                      <span>{tab.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-[#E6F0FA] text-[#1565C0]"
                        }`}
                      >
                        {tab.count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Desktop & Tablet Comparison Table */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="hidden md:block bg-white rounded-3xl shadow-[0_14px_40px_-16px_rgba(11,37,69,0.14)] border border-[#D6EAF8] overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-[#EAF2FA] to-[#E6F0FA] text-[#0B2545] border-b border-[#D6EAF8]">
                    <th scope="col" className="py-4 pl-6 pr-4 text-[11px] font-bold uppercase tracking-widest">
                      Therapy / Package
                    </th>
                    <th scope="col" className="py-4 px-4 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap">
                      Type
                    </th>
                    <th scope="col" className="py-4 px-4 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap">
                      Duration
                    </th>
                    <th scope="col" className="py-4 px-4 text-[11px] font-bold uppercase tracking-widest">
                      Key Focus
                    </th>
                    <th scope="col" className="py-4 px-4 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap">
                      Price
                    </th>
                    <th scope="col" className="py-4 pl-4 pr-6 text-right text-[11px] font-bold uppercase tracking-widest whitespace-nowrap">
                      Booking
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6F0FA]">
                  {visibleItems.map((item) => {
                    const key = String(item.id);
                    const showThumb = item.image && !failedThumbs[key];
                    const isBestValue =
                      item.badge?.toLowerCase() === "best value";

                    return (
                      <tr
                        key={key}
                        className={`group transition-colors align-middle ${
                          isBestValue
                            ? "bg-[#F0F7FF] border-l-4 border-l-[#1565C0] hover:bg-[#E6F2FC]"
                            : "bg-white border-l-4 border-l-transparent hover:bg-[#F7FAFE]"
                        }`}
                      >
                        <td className="py-5 pl-5 pr-4">
                          <div className="flex items-center gap-4 min-w-[220px]">
                            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#E6F0FA] shrink-0 border border-[#D6EAF8] shadow-sm">
                              {showThumb ? (
                                <img
                                  src={item.image}
                                  alt={item.imageAlt || item.title}
                                  loading="lazy"
                                  onError={() =>
                                    setFailedThumbs((prev) => ({ ...prev, [key]: true }))
                                  }
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-xs font-bold text-[#1565C0]">
                                  CT
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-[#0B2545] text-base leading-snug">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span
                                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                                      isBestValue
                                        ? "bg-[#1565C0] text-white shadow-sm"
                                        : "bg-[#D6EAF8] text-[#0B2545]"
                                    }`}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-[#2F4F6F] mt-1 leading-relaxed line-clamp-2 max-w-xs">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${
                              item.isCombo
                                ? "bg-[#D6EAF8]/70 text-[#0B2545] border-[#AED6F1]"
                                : "bg-[#F0F7FF] text-[#1565C0] border-[#D6EAF8]"
                            }`}
                          >
                            <TherapyTypeIcon item={item} />
                            {item.isCombo ? "Combo Package" : "Single Therapy"}
                          </span>
                        </td>

                        <td className="py-5 px-4 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A5F]">
                            <Clock size={14} className="text-[#1565C0] shrink-0" aria-hidden="true" />
                            {item.duration || "—"}
                          </span>
                        </td>

                        <td className="py-5 px-4">
                          <ul className="flex flex-wrap gap-1.5 max-w-[260px]">
                            {item.benefits.map((benefit, idx) => (
                              <li
                                key={idx}
                                className="inline-flex items-center gap-1 text-xs bg-[#F4F9FE] border border-[#E6F0FA] text-[#1E3A5F] px-2.5 py-1 rounded-full"
                              >
                                <Check size={12} className="text-[#1565C0] shrink-0" aria-hidden="true" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </td>

                        <td className="py-5 px-4 whitespace-nowrap">
                          {renderPrice(item)}
                        </td>

                        <td className="py-5 pl-4 pr-6 text-right whitespace-nowrap">
                          <Link
                            href={`/bookings?service=${encodeURIComponent(item.title)}`}
                            className="btn-primary gap-1.5 px-5 py-2.5 text-xs lg:text-sm"
                          >
                            <span>Book Now</span>
                            <ArrowRight size={14} aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Mobile Stacked Comparison Cards */}
          <div className="md:hidden space-y-4">
            {visibleItems.map((item, idx) => {
              const key = String(item.id);
              const showThumb = item.image && !failedThumbs[key];
              const isBestValue = item.badge?.toLowerCase() === "best value";

              return (
                <motion.article
                  key={key}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.2) }}
                  className={`rounded-2xl shadow-md border p-4 sm:p-5 space-y-4 ${
                    isBestValue
                      ? "bg-[#F0F7FF] border-[#1565C0]/40 ring-1 ring-[#1565C0]/15"
                      : "bg-white border-[#D6EAF8]"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-[#E6F0FA] shrink-0 border border-[#D6EAF8]">
                      {showThumb ? (
                        <img
                          src={item.image}
                          alt={item.imageAlt || item.title}
                          loading="lazy"
                          onError={() =>
                            setFailedThumbs((prev) => ({ ...prev, [key]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs font-bold text-[#1565C0]">
                          CT
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            item.isCombo
                              ? "bg-[#D6EAF8]/70 text-[#0B2545] border-[#AED6F1]"
                              : "bg-[#F0F7FF] text-[#1565C0] border-[#D6EAF8]"
                          }`}
                        >
                          <TherapyTypeIcon item={item} />
                          {item.isCombo ? "Combo Package" : "Single Therapy"}
                        </span>
                        {item.badge && (
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                              isBestValue
                                ? "bg-[#1565C0] text-white"
                                : "bg-[#D6EAF8] text-[#0B2545]"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-[#0B2545] leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[#2F4F6F] leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="flex flex-wrap gap-1.5">
                    {item.benefits.map((benefit, bIdx) => (
                      <li
                        key={bIdx}
                        className="inline-flex items-center gap-1 text-xs bg-[#F4F9FE] border border-[#E6F0FA] text-[#1E3A5F] px-2.5 py-1 rounded-full"
                      >
                        <Check size={12} className="text-[#1565C0] shrink-0" aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 gap-3 rounded-xl bg-[#EAF2FA]/70 border border-[#D6EAF8]/80 px-3.5 py-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2F4F6F] mb-1">
                        Duration
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545]">
                        <Clock size={14} className="text-[#1565C0] shrink-0" aria-hidden="true" />
                        {item.duration || "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2F4F6F] mb-1">
                        Price
                      </p>
                      {renderPrice(item, true)}
                    </div>
                  </div>

                  <Link
                    href={`/bookings?service=${encodeURIComponent(item.title)}`}
                    className="btn-primary w-full gap-1.5 py-3 text-sm"
                  >
                    <span>Book Now</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Small floating quick-access shortcut (appears after scrolling; hides when section is visible) */}
      <AnimatePresence>
        {showFloatingShortcut && !isSectionVisible && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            onClick={scrollToComparison}
            aria-label="Jump to Compare Therapies section"
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2 rounded-full bg-[#0B2545] text-white px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-lg hover:bg-[#1565C0] transition-colors"
          >
            <ArrowDownUp size={15} aria-hidden="true" />
            <span>Compare Therapies</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
