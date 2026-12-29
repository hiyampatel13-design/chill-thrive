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
    <section className="py-16 md:py-20 bg-gradient-to-b from-[#E6F0FA] via-[#F2F7FC] to-[#EAF2FA]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
            <p className="ct-eyebrow">
              Insights from the Pros
            </p>
            <span className="h-px w-8 bg-[#1565C0]/45" aria-hidden="true" />
          </div>
          <h2 className="ct-h2 uppercase">
            What Experts Say
          </h2>
          <div className="ct-divider mt-5" aria-hidden="true" />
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
              className={`rounded-3xl p-8 lg:p-10 text-center transition-all border border-[#D6EAF8] shadow-[0_20px_50px_-28px_rgba(11,37,69,0.18)]
                ${
                  expert.highlight
                    ? "bg-gradient-to-b from-[#D6EAF8] to-[#EBF5FB] md:scale-105"
                    : "bg-white/95"
                }`}
            >
              {/* Image */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#AED6F1]">
                  <Image
                    src={expert.image}
                    alt={`${expert.name}, ${expert.role}`}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Quote */}
              <p className="text-[#133B5C] text-lg leading-relaxed mb-6">
                “{expert.quote}”
              </p>

              {/* Name */}
              <h4 className="text-base font-medium tracking-wide text-[#0B2545]">
                — {expert.name}
              </h4>
              <p className="text-sm text-[#1565C0] font-medium mt-1">
                {expert.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}