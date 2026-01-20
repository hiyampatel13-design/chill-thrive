"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";
import Link from "next/link";

type Service = {
  id: number;
  title: string;
  price: number;
  original_price?: number;
  description: string;
  duration: string;
  image_url: string;
};

// 1. UPDATED BENEFITS MAP: Distinct text for each specific combo
const benefitsMap: Record<string, string[]> = {
  // Single Services
  "Ice Bath": ["Muscle recovery", "Reduced soreness", "Improved focus"],
  "Jacuzzi": ["Muscle relaxation", "Improved blood flow", "Stress relief"],
  "Steam Bath": ["Detox", "Skin rejuvenation", "Mental relaxation"],
  
  // Specific Combos (Unique wording for each)
  "Shock and Soothe": ["Rapid Circulation Boost", "Flushes Lactic Acid", "Total Muscle Reset"], // Ice + Jacuzzi
  "Glow and Go": ["Deep Pore Detox", "Instant Skin Radiance", "Immunity Kickstart"], // Ice + Steam
  "Ultimate": ["Total System Reboot", "Deep Sleep Primer", "Peak Performance State"], // Full Recovery
  
  // Fallback for generic combos
  "Combo": ["Full body reset", "Enhanced recovery", "Best value deal"],
  
  // Default fallback
  "default": ["Relaxation", "Recovery", "Wellness"]
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await supabase.from("services").select("*").order("id", { ascending: true });
      setServices(data || []);
      setLoading(false);
    };
    fetchServices();
  }, []);

  // 2. SMARTER MATCHING LOGIC
  const getBenefits = (title: string) => {
    // Check for exact combo names first (Case insensitive check)
    if (title.toLowerCase().includes("shock")) return benefitsMap["Shock and Soothe"];
    if (title.toLowerCase().includes("glow")) return benefitsMap["Glow and Go"];
    if (title.toLowerCase().includes("ultimate") || title.toLowerCase().includes("full")) return benefitsMap["Ultimate"];
    
    // Then check for ingredients (Ice, Jacuzzi, Steam)
    if (title.includes("Ice") && title.includes("Jacuzzi")) return benefitsMap["Shock and Soothe"];
    if (title.includes("Ice") && title.includes("Steam")) return benefitsMap["Glow and Go"];
    
    // Then check for single keywords
    const key = Object.keys(benefitsMap).find(k => title.toLowerCase().includes(k.toLowerCase()));
    
    return benefitsMap[key || "default"];
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-blue-600">Loading experiences...</div>;

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-3">OUR SERVICES</h1>
          <p className="text-gray-500 text-sm tracking-wide uppercase">Science-backed recovery for body and mind</p>
        </div>

        <div className="space-y-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col md:flex-row border border-gray-100 h-auto md:h-[26rem]"
            >
              
              {/* Image Section */}
              <div className="md:w-1/2 h-64 md:h-full relative shrink-0">
                {service.image_url ? (
                  <img 
                    src={service.image_url} 
                    alt={service.title} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-50 flex items-center justify-center text-blue-300 font-bold">
                    CHILL THRIVE
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-2xl font-bold text-blue-900">{service.title}</h2>
                    {service.duration && (
                      <span className="text-xs font-bold text-blue-500 bg-blue-50 px-3 py-1 rounded-full whitespace-nowrap">
                        ⏱ {service.duration}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-2">
                    {service.description}
                  </p>

                  {/* Benefits Section */}
                  <div className="mb-6">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-2">Key Benefits</p>
                    <ul className="grid grid-cols-1 gap-2">
                      {getBenefits(service.title).map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                          <span className="text-green-500 font-bold">✓</span> {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Price & Button */}
                <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-2">
                  <div>
                    <p className="text-xs text-gray-400 font-bold mb-1">PRICE</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-blue-600">₹{service.price}</span>
                      {service.original_price && (
                        <span className="text-lg text-gray-300 line-through">₹{service.original_price}</span>
                      )}
                    </div>
                  </div>
                  
<<<<<<< HEAD
                  {/* 👇 FIXED LINK: Sends Title instead of ID */}
                  <Link href={`/bookings?service=${encodeURIComponent(service.title)}`}>
=======
                  <Link href={`/bookings?id=${service.id}`}>
>>>>>>> richa-changes
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                      Book Now
                    </button>
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </main>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> richa-changes
