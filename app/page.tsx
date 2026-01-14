"use client";

import Image from "next/image";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-blue-900">
      {/* Hero Section */}
      
        <section className="relative h-screen flex items-center justify-center text-center"> {/* YouTube Background */} {/* YouTube Background */} <iframe src="https://www.youtube.com/embed/wqH_2z21zEc?autoplay=1&mute=1&loop=1&controls=0&playlist=wqH_2z21zEc" className="absolute inset-0 w-full h-full object-cover" frameBorder="0" allow="autoplay; fullscreen" ></iframe>
        {/* Overlay */}
        <div className="absolute inset-0 bg-blue-900/40" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-3xl px-6 text-white">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Image
              src="/logo.png"
              alt="Chill Thrive Logo"
              width={80}
              height={80}
              className="rounded-full"
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Welcome to Chill Thrive
          </h1>
          <p className="text-lg md:text-xl italic mb-2">
            “Welcome to Chill Thrive - Where Recovery Meets Resilience.”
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

      {/* About Us Section */}
      <section className="py-16 px-6 bg-gradient-to-b from-white to-blue-50 text-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-6">About Us</h2>
        <p className="max-w-2xl mx-auto text-lg text-blue-800 leading-relaxed">
          At Chill Thrive, we combine science and wellness to help you recover
          faster, build resilience, and restore balance. Our mission is to
          provide safe, effective cold therapy experiences that rejuvenate both
          body and mind. With a calm and premium environment, we aim to make
          recovery accessible, trusted, and transformative.
        </p>
      </section>
    </main>
  );
}