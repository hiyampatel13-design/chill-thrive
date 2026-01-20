"use client";

import { useState } from "react";
import Image from "next/image";

const experts = [
  {
    name: "Dr. Anjali Mehta",
    role: "Wellness Specialist",
    image: "/images/experts/anjali.jpg",
    quote:
      "Cold therapy at Chill Thrive helps boost immunity, reduce stress, and improve overall wellness.",
  },
  {
    name: "Rohan Kapoor",
    role: "Fitness Coach",
    image: "/images/experts/rohan.jpg",
    quote:
      "Our cold plunge sessions accelerate recovery, improve physical performance, and enhance mental resilience.",
  },
  {
    name: "Priya Sharma",
    role: "Mental Health Expert",
    image: "/images/experts/priya.jpg",
    quote:
      "Regular cold exposure promotes better mood, reduces anxiety, and improves mental clarity.",
  },
];

export default function ExpertSection() {
  const [active, setActive] = useState(1);

  return (
    <section className="py-24 bg-white">
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-sm text-green-600 mb-2">Insights from the Pros</p>
        <h2 className="text-4xl font-semibold text-gray-900">
          What Experts Say!
        </h2>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {experts.map((expert, index) => (
          <div
            key={index}
            className={`rounded-2xl px-8 py-10 text-center shadow-md transition-all duration-300 ${
              index === active
                ? "bg-[#F6EBDD] scale-105"
                : "bg-white"
            }`}
          >
            {/* Image */}
            <div className="flex justify-center mb-6">
              <Image
                src={expert.image}
                alt={expert.name}
                width={80}
                height={80}
                className="rounded-full object-cover"
              />
            </div>

            {/* Quote */}
            <p className="text-gray-700 leading-relaxed mb-6">
              {expert.quote}
            </p>

            {/* Name */}
            <p className="font-semibold text-gray-900">
              – {expert.name}
            </p>

            {/* Role */}
            <p className="text-sm text-gray-500">
              {expert.role}
            </p>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-10 gap-3">
        {experts.map((_, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`w-2.5 h-2.5 rounded-full transition ${
              index === active
                ? "bg-orange-500"
                : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
