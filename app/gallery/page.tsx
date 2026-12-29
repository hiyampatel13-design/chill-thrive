"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";

const galleryImages = [
  { src: "/images/gallery/pic1.jpg", title: "Cold Therapy" },
  { src: "/images/gallery/pic2.jpg", title: "Mindful Space" },
  { src: "/images/gallery/pic3.jpg", title: "Recovery Zone" },
  { src: "/images/gallery/pic4.jpg", title: "Wellness Rituals" },
  { src: "/images/gallery/pic5.jpg", title: "Healing Moments" },
  { src: "/images/gallery/pic6.jpg", title: "Inner Calm" },
];

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerIndexRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null;

  const openLightbox = (index: number) => {
    lastTriggerIndexRef.current = index;
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    const prevIdx = lastTriggerIndexRef.current;
    if (prevIdx !== null) {
      requestAnimationFrame(() => triggerRefs.current[prevIdx]?.focus());
    }
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryImages.length
    );
  };

  // Lock background scroll and handle keyboard navigation while lightbox is open
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const currentImage = activeIndex !== null ? galleryImages[activeIndex] : null;

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-[#F4F9FE] via-[#EBF4FC] to-[#E6F0FA] px-4 sm:px-6 pt-16 sm:pt-20 lg:pt-24 pb-20 text-[#1E3A5F]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[24rem] w-[42rem] -translate-x-1/2 rounded-full bg-[#D6EAF8]/55 blur-3xl"
      />

      {/* Header */}
      <section className="relative z-10 max-w-4xl mx-auto mb-16 md:mb-20 text-center">
        <div className="inline-flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
          <span className="ct-eyebrow">Chill Thrive</span>
          <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
        </div>
        <h1 className="ct-h1">Our Gallery</h1>
        <div className="ct-divider my-6" aria-hidden="true" />
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#2F4F6F] leading-[1.85]">
          Moments of calm, recovery, and mindful living at Chill Thrive.
        </p>
      </section>

      {/* Gallery Grid */}
      <section className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
        {galleryImages.map((img, index) => (
          <div key={img.src} className="relative group isolate">
            {/* Organic Background Shape */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 bg-gradient-to-tr from-[#D6EAF8] to-[#AED6F1]/70 rounded-[50%_50%_40%_60%/60%_40%_50%_50%] blur-md rotate-3 -z-10 transition-transform duration-700 group-hover:rotate-6"
            />

            {/* Accessible Image Trigger */}
            <button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              type="button"
              onClick={() => openLightbox(index)}
              aria-label={`View larger photo: ${img.title}`}
              className="block w-full text-left focus:outline-none rounded-[2rem] cursor-zoom-in"
            >
              <div className="relative p-2 bg-white/90 rounded-[2rem] ring-1 ring-white shadow-[0_22px_50px_-24px_rgba(11,37,69,0.22)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_28px_60px_-24px_rgba(11,37,69,0.3)]">
                <div className="relative overflow-hidden rounded-[1.5rem] bg-[#E6F0FA]">
                  <Image
                    src={img.src}
                    alt={img.title}
                    width={500}
                    height={650}
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="w-full h-72 sm:h-80 md:h-[340px] lg:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle hover cue */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#0B2545]/0 group-hover:bg-[#0B2545]/15 transition-colors duration-300 flex items-end justify-end p-4"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B2545] shadow-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <Expand size={16} />
                    </span>
                  </div>
                </div>
              </div>
            </button>

            {/* Caption */}
            <p className="mt-5 text-center text-xs font-medium uppercase tracking-[0.22em] text-[#1565C0]">
              {img.title}
            </p>
          </div>
        ))}
      </section>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {currentImage && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${currentImage.title} — image ${activeIndex + 1} of ${galleryImages.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B2545]/85 backdrop-blur-sm p-4 sm:p-6"
          >
            {/* Close Button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              aria-label="Close lightbox"
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#0B2545] shadow-lg hover:bg-[#E6F0FA] transition"
            >
              <X size={20} aria-hidden="true" />
            </button>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#0B2545] shadow-lg hover:bg-[#E6F0FA] transition"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#0B2545] shadow-lg hover:bg-[#E6F0FA] transition"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>

            {/* Image Panel (stops click propagation so clicking outside closes) */}
            <motion.figure
              key={currentImage.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full flex flex-col items-center"
            >
              <div className="relative w-full max-h-[75vh] overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/20 shadow-2xl flex items-center justify-center">
                <img
                  src={currentImage.src}
                  alt={currentImage.title}
                  className="max-h-[75vh] w-auto max-w-full object-contain rounded-2xl"
                />
              </div>
              <figcaption className="mt-4 flex items-center gap-4 text-center text-white">
                <span className="text-sm sm:text-base font-medium uppercase tracking-[0.2em]">
                  {currentImage.title}
                </span>
                <span className="h-3.5 w-px bg-white/30" aria-hidden="true" />
                <span className="text-xs text-[#D6EAF8] tabular-nums">
                  {activeIndex + 1} / {galleryImages.length}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
