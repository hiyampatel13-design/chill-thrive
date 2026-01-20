"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ExpertSection() {
  const experts = [
    {
      name: "Dr. Anjali Mehta",
      role: "Wellness Specialist",
      quote:
        "Cold therapy at Chill Thrive helps boost immunity, reduce stress, and improve overall wellness.",
      image: "/images/experts/anjali.jpg",
    },
    {
      name: "Rohan Kapoor",
      role: "Fitness Coach",
      quote:
        "Our cold plunge sessions accelerate recovery, improve physical performance, and enhance mental resilience.",
      image: "/images/experts/rohan.jpg",
      highlight: true,
    },
    {
      name: "Priya Sharma",
      role: "Mental Health Expert",
      quote:
        "Regular cold exposure promotes better mood, reduces anxiety, and improves mental clarity.",
      image: "/images/experts/priya.jpg",
    },
  ];

  return (
    /* Changed py-24 to py-10 to remove excessive white space */
    <section className="py-10 bg-[#EAF2FA]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-[#5DADE2] mb-2">
            Insights from the Pros
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#0B2545]">
            What Experts Say
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {experts.map((expert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`rounded-3xl p-10 shadow-xl text-center transition-all
                ${
                  expert.highlight
                    ? "bg-gradient-to-b from-[#D6EAF8] to-[#EBF5FB] scale-105"
                    : "bg-white"
                }`}
            >
              {/* Image */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#AED6F1]">
                  <Image
                    src={expert.image}
                    alt={expert.name}
                    width={96}
                    height={96}
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Quote */}
              <p className="text-[#133B5C] text-lg leading-relaxed mb-6">
                “{expert.quote}”
              </p>

              {/* Name */}
              <h4 className="text-lg font-semibold text-[#0B2545]">
                — {expert.name}
              </h4>
              <p className="text-sm text-[#5DADE2] mt-1">
                {expert.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}