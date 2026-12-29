"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";
import { services as localServices } from "@/data/services";
import { combos as localCombos } from "@/data/combos";
import TherapyComparison, { type ComparisonItem } from "@/components/TherapyComparison";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

type Service = {
  id: number | string;
  title: string;
  price: number;
  original_price?: number;
  description: string;
  duration: string;
  image_url: string;
  benefits?: string[];
  badge?: string;
};

const parsePrice = (value: string): number => {
  const digits = value.replace(/[^0-9]/g, "");
  return digits ? Number(digits) : 0;
};

const FALLBACK_SERVICES: Service[] = [
  ...localServices.map((s) => ({
    id: s.id,
    title: s.name,
    price: parsePrice(s.price),
    description: s.description,
    duration: s.duration,
    image_url: s.image,
    benefits: s.benefits,
  })),
  ...localCombos.map((c) => ({
    id: c.id,
    title: c.name,
    price: parsePrice(c.discountedPrice),
    original_price: parsePrice(c.originalPrice),
    description: `Curated recovery combo designed to pair complementary therapies in one seamless session.`,
    duration: c.duration,
    image_url: "/images/services/combo.png",
    badge: c.badge,
  })),
];

type CardImage = {
  src: string;
  alt: string;
  position?: string;
};

const COMBO_IMAGES: Record<string, CardImage[]> = {
  iceSteam: [
    { src: "/images/services/icebath.jpg", alt: "Ice Bath Therapy", position: "object-[42%_center]" },
    { src: "/images/services/steam.jpg", alt: "Steam Bath", position: "object-[52%_25%]" },
  ],
  iceJacuzzi: [
    { src: "/images/services/icebath.jpg", alt: "Ice Bath Therapy", position: "object-[42%_center]" },
    { src: "/images/services/jacuzzi.jpg", alt: "Jacuzzi Therapy", position: "object-[35%_30%]" },
  ],
  fullRecovery: [
    { src: "/images/services/icebath.jpg", alt: "Ice Bath Therapy", position: "object-[42%_center]" },
    { src: "/images/services/jacuzzi.jpg", alt: "Jacuzzi Therapy", position: "object-[35%_30%]" },
    { src: "/images/services/steam.jpg", alt: "Steam Bath", position: "object-[52%_25%]" },
  ],
};

const getCardImages = (service: Service): CardImage[] => {
  const title = service.title.toLowerCase();
  const id = String(service.id).toLowerCase();

  // Balanced multi-image collages for combo cards (also handles live Supabase combos)
  if (
    id === "full-recovery" ||
    title.includes("full recovery") ||
    title.includes("ultimate") ||
    (title.includes("ice") && title.includes("jacuzzi") && title.includes("steam"))
  ) {
    return COMBO_IMAGES.fullRecovery;
  }
  if (
    id === "ice-steam" ||
    title.includes("glow") ||
    (title.includes("ice") && title.includes("steam"))
  ) {
    return COMBO_IMAGES.iceSteam;
  }
  if (
    id === "ice-jacuzzi" ||
    title.includes("shock") ||
    (title.includes("ice") && title.includes("jacuzzi"))
  ) {
    return COMBO_IMAGES.iceJacuzzi;
  }
  if (service.image_url?.includes("combo.png") || title.includes("combo")) {
    return COMBO_IMAGES.fullRecovery;
  }

  // Single image for individual therapies
  if (!service.image_url) return [];
  const position =
    service.image_url.includes("steam")
      ? "object-[50%_25%]"
      : service.image_url.includes("jacuzzi")
      ? "object-[50%_30%]"
      : "object-center";

  return [{ src: service.image_url, alt: service.title, position }];
};

const benefitsMap: Record<string, string[]> = {
  "Ice Bath": ["Muscle recovery", "Reduced soreness", "Improved focus"],
  "Jacuzzi": ["Muscle relaxation", "Improved blood flow", "Stress relief"],
  "Steam Bath": ["Detox", "Skin rejuvenation", "Mental relaxation"],
  "Shock and Soothe": ["Rapid Circulation Boost", "Flushes Lactic Acid", "Total Muscle Reset"],
  "Glow and Go": ["Deep Pore Detox", "Instant Skin Radiance", "Immunity Kickstart"],
  "Ultimate": ["Total System Reboot", "Deep Sleep Primer", "Peak Performance State"],
  "Combo": ["Full body reset", "Enhanced recovery", "Best value deal"],
  "default": ["Relaxation", "Recovery", "Wellness"]
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data, error } = await supabase
          .from("services")
          .select("*")
          .order("id", { ascending: true });

        if (error || !data || data.length === 0) {
          setServices(FALLBACK_SERVICES);
          setUsingFallback(true);
        } else {
          setServices(data);
          setUsingFallback(false);
        }
      } catch {
        setServices(FALLBACK_SERVICES);
        setUsingFallback(true);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const getBenefits = (service: Service) => {
    if (service.benefits && service.benefits.length > 0) return service.benefits;
    const title = service.title;
    if (title.toLowerCase().includes("shock")) return benefitsMap["Shock and Soothe"];
    if (title.toLowerCase().includes("glow")) return benefitsMap["Glow and Go"];
    if (title.toLowerCase().includes("ultimate") || title.toLowerCase().includes("full")) return benefitsMap["Ultimate"];
    if (title.includes("Ice") && title.includes("Jacuzzi")) return benefitsMap["Shock and Soothe"];
    if (title.includes("Ice") && title.includes("Steam")) return benefitsMap["Glow and Go"];
    const key = Object.keys(benefitsMap).find(k => title.toLowerCase().includes(k.toLowerCase()));
    return benefitsMap[key || "default"];
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#E6F0FA] flex flex-col items-center justify-center px-6 text-[#1E3A5F]" role="status" aria-live="polite">
        <div className="h-12 w-12 rounded-full border-4 border-[#7FB3D5] border-t-[#1565C0] animate-spin mb-4" aria-hidden="true" />
        <p className="text-lg text-[#1565C0]">Loading experiences...</p>
      </main>
    );
  }

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#F4F9FE] via-[#EBF4FC] to-[#E6F0FA] pt-16 sm:pt-20 lg:pt-24 pb-20 px-4 sm:px-6 text-[#1E3A5F]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#D6EAF8]/55 blur-3xl"
      />
      <div className="relative z-10 max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-14 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
            <span className="ct-eyebrow">Chill Thrive</span>
            <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
          </div>
          <h1 className="ct-h1">
            Our Services
          </h1>
          <div className="ct-divider my-6" aria-hidden="true" />
          <p className="text-base sm:text-lg text-[#2F4F6F] leading-[1.85] max-w-2xl mx-auto">
            Science-backed recovery for body and mind
          </p>
          {usingFallback && (
            <p className="mt-6 inline-block rounded-full bg-white/80 px-4 py-2 text-xs font-sans text-[#2F4F6F] shadow-sm">
              Showing our standard recovery menu while live pricing reconnects.
            </p>
          )}
          {services.length > 0 && (
            <div className="mt-7">
              <a
                href="#therapy-comparison"
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById("therapy-comparison");
                  if (!target) return;
                  const prefersReduced = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches;
                  target.scrollIntoView({
                    behavior: prefersReduced ? "auto" : "smooth",
                    block: "start",
                  });
                }}
                className="btn-primary gap-2 px-7 py-3 shadow-md"
              >
                <span>Compare Therapies</span>
                <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Empty State */}
        {services.length === 0 ? (
          <div className="bg-white/90 rounded-3xl shadow-xl p-10 text-center max-w-xl mx-auto">
            <h2 className="text-2xl font-semibold text-[#1565C0] mb-3">
              No Services Available Right Now
            </h2>
            <p className="text-[#2F4F6F] mb-6">
              Please check back shortly or reach out to us to learn about available sessions.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[#1565C0] text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-[#2F4F6F] transition-colors shadow-lg"
            >
              Contact Us
            </Link>
          </div>
        ) : (
        /* Services & Combos List */
        <div className="space-y-8">
          {services.map((service) => {
            const cardImages = getCardImages(service);
            const visibleImages = cardImages.filter(
              (img, idx) => !failedImages[`${service.id}-${idx}`]
            );

            return (
            <article
              key={service.id}
              className="bg-white/90 backdrop-blur rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col md:flex-row md:min-h-[330px]"
            >
              {/* Image / Collage Section (absolutely bounded so intrinsic image height never stretches the card) */}
              <div className="relative w-full h-56 sm:h-64 md:h-auto md:w-[46%] lg:w-[48%] shrink-0 overflow-hidden bg-blue-50">
                <div className="absolute inset-0">
                  {visibleImages.length === 0 ? (
                    <div className="w-full h-full bg-blue-50 flex items-center justify-center text-[#1565C0] font-bold tracking-wider">
                      CHILL THRIVE
                    </div>
                  ) : visibleImages.length === 1 ? (
                    <img
                      src={visibleImages[0].src}
                      alt={visibleImages[0].alt}
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [`${service.id}-${cardImages.indexOf(visibleImages[0])}`]: true,
                        }))
                      }
                      className={`w-full h-full object-cover ${visibleImages[0].position || "object-center"} transition-transform duration-700 hover:scale-105`}
                    />
                  ) : visibleImages.length === 2 ? (
                    <div className="w-full h-full grid grid-cols-2 gap-1 bg-white">
                      {visibleImages.map((img) => {
                        const origIdx = cardImages.indexOf(img);
                        return (
                          <div key={`${service.id}-${origIdx}`} className="relative w-full h-full overflow-hidden">
                            <img
                              src={img.src}
                              alt={img.alt}
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [`${service.id}-${origIdx}`]: true,
                                }))
                              }
                              className={`w-full h-full object-cover ${img.position || "object-center"} transition-transform duration-700 hover:scale-105`}
                            />
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-1 bg-white">
                      {visibleImages.slice(0, 3).map((img, i) => {
                        const origIdx = cardImages.indexOf(img);
                        return (
                          <div
                            key={`${service.id}-${origIdx}`}
                            className={`relative w-full h-full overflow-hidden ${i === 0 ? "row-span-2" : ""}`}
                          >
                            <img
                              src={img.src}
                              alt={img.alt}
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [`${service.id}-${origIdx}`]: true,
                                }))
                              }
                              className={`w-full h-full object-cover ${img.position || "object-center"} transition-transform duration-700 hover:scale-105`}
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {service.badge && (
                  <span className="absolute top-3 left-3 z-10 bg-[#1565C0] text-white text-xs font-sans font-semibold px-3 py-1 rounded-full shadow-md">
                    {service.badge}
                  </span>
                )}
              </div>

              {/* Content Section */}
              <div className="flex-1 p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <h2 className="text-xl sm:text-2xl font-semibold text-[#1565C0] leading-snug">
                      {service.title}
                    </h2>
                    {service.duration && (
                      <span className="text-xs font-sans font-semibold text-[#1565C0] bg-[#E6F0FA] px-3 py-1 rounded-full whitespace-nowrap">
                        ⏱ {service.duration}
                      </span>
                    )}
                  </div>

                  <p className="text-[#2F4F6F] text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Benefits Section */}
                  <div className="pt-1">
                    <p className="text-[11px] font-sans font-bold text-[#3B5A7A] uppercase tracking-wider mb-2">
                      Key Benefits
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {getBenefits(service).map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[#1E3A5F]">
                          <span className="text-green-600 font-bold leading-5" aria-hidden="true">✓</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Price & Button */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-4 mt-6">
                  <div>
                    <p className="text-xs font-sans text-[#3B5A7A] font-semibold mb-0.5">Price</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl sm:text-3xl font-bold text-[#1565C0]">
                        ₹{service.price}
                      </span>
                      {service.original_price && (
                        <span className="text-base sm:text-lg text-gray-400 line-through">
                          ₹{service.original_price}
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    href={`/bookings?service=${encodeURIComponent(service.title)}`}
                    className="inline-block bg-[#1565C0] text-white px-7 py-2.5 rounded-xl font-sans font-semibold text-sm hover:bg-[#2F4F6F] transition-colors shadow-md"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </article>
            );
          })}
        </div>
        )}

        {/* Therapy & Package Comparison Section */}
        {services.length > 0 && (
          <TherapyComparison
            items={services.map((service): ComparisonItem => {
              const titleLower = service.title.toLowerCase();
              const idLower = String(service.id).toLowerCase();
              const isCombo = Boolean(
                service.original_price ||
                  service.badge ||
                  titleLower.includes("combo") ||
                  titleLower.includes("+") ||
                  titleLower.includes("shock") ||
                  titleLower.includes("glow") ||
                  titleLower.includes("ultimate") ||
                  idLower.includes("combo")
              );
              const thumb = getCardImages(service)[0];
              return {
                id: service.id,
                title: service.title,
                description: service.description,
                duration: service.duration,
                price: service.price,
                original_price: service.original_price,
                benefits: getBenefits(service),
                badge: service.badge,
                image: thumb?.src,
                imageAlt: thumb?.alt || service.title,
                isCombo,
              };
            })}
          />
        )}

      </div>
    </main>
  );
}
