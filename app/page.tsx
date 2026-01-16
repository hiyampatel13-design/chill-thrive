"use client";

import Image from "next/image";
import ServicesPreview from "@/components/services-preview";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-blue-900">
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline>
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-blue-900/40" />
        <div className="relative z-10 max-w-3xl px-6 text-white">
          <div className="flex justify-center mb-6">
            <Image src="/images/gallery/logo.jpeg" alt="Chill Thrive Logo" width={90} height={90} className="rounded-full" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to Chill Thrive</h1>
          <p className="text-lg md:text-xl italic mb-2">“Where Recovery Meets Resilience.”</p>
          <p className="text-lg md:text-xl mb-6">Rejuvenate your body. Reset your mind.</p>
          <a href="/services1" className="inline-block bg-white text-blue-900 font-semibold px-6 py-3 rounded-lg shadow hover:bg-blue-100 transition">Explore Services</a>
        </div>
      </section>
      <section className="py-16 px-6 bg-gradient-to-b from-white to-blue-50 text-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">About Us</h2>
        <p className="max-w-2xl mx-auto text-lg text-blue-800 leading-relaxed">
          At Chill Thrive, we combine science and wellness to help you recover faster, build resilience, and restore balance.
        </p>
      </section>
      <ServicesPreview />
    </main>
  );
}