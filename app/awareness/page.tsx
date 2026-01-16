"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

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
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative w-[300px] h-[300px] md:w-[350px] md:h-[350px] rounded-full overflow-hidden 
                 border-[6px] border-white shadow-2xl z-10 bg-white shrink-0"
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

/* ---------------- MAIN PAGE ---------------- */
export default function AwarenessPage() {
  const [content, setContent] = useState<any>(null);

  // FETCH DATA
  useEffect(() => {
    fetch(`/api/awareness?t=${Date.now()}`, { 
      cache: "no-store",
      headers: { 'Pragma': 'no-cache' }
    }) 
      .then((res) => res.json())
      .then((data) => setContent(data))
      .catch((err) => console.error(err));
  }, []);

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50 text-blue-900 font-serif text-xl">
        Loading...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#eef6ff] to-white px-4 py-20 overflow-hidden">
      
      {/* 1. Header Section */}
      <section className="relative max-w-4xl mx-auto text-center mb-20">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4 block"
        >
          Our Philosophy
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-serif text-blue-950 mb-6 leading-tight"
        >
          {content.hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto"
        >
          {content.hero.intro}
        </motion.p>
      </section>

      {/* 2. Timeline Section */}
      <section className="relative max-w-6xl mx-auto">
        
        {/* The Central Solid Line (Visible only on Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 -translate-x-1/2" />

        <div className="space-y-24">
          
          {content.sections.map((section: any, index: number) => {
             const isEven = index % 2 === 0;

             return (
              <div key={section.id || index} className="relative flex flex-col md:flex-row items-center justify-center gap-12 md:gap-0">
                
                {/* CENTER DOT */}
                <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-md z-20" />

                {/* LEFT SIDE (Text or Video) */}
                <div className={`flex-1 flex ${isEven ? 'justify-end md:pr-16' : 'justify-start md:pl-16 order-last'}`}>
                  {isEven ? (
                    <TextBlock title={section.title} desc={section.desc} />
                  ) : (
                    <VideoCircle src={section.video} />
                  )}
                </div>

                {/* RIGHT SIDE (Video or Text) */}
                <div className={`flex-1 flex ${isEven ? 'justify-start md:pl-16' : 'justify-end md:pr-16'}`}>
                  {isEven ? (
                    <VideoCircle src={section.video} />
                  ) : (
                    <TextBlock title={section.title} desc={section.desc} />
                  )}
                </div>

              </div>
             )
          })}
        </div>
      </section>

      {/* 3. Bottom Call to Action */}
      <div className="text-center mt-24">
         <p className="text-gray-400 text-sm tracking-widest uppercase">Start your journey today</p>
      </div>
    </main>
  );
}

/* --- UPDATED Helper Component for Text --- */
function TextBlock({ title, desc }: { title: string, desc: string }) {
  // 👇 Logic: Removed "align" prop. Now everything is ALWAYS Center Aligned.
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-md w-full text-center" // Force Center Alignment
    >
      <h2 className="text-4xl font-serif text-blue-950 mb-4 relative inline-block">
        {title}
        {/* Centered Underline */}
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-blue-300 rounded-full" />
      </h2>
      
      {/* Centered Description Text */}
      <p className="text-gray-600 text-lg leading-relaxed text-center">
        {desc}
      </p>
    </motion.div>
  );
}