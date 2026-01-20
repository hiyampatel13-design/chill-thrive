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

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await supabase.from("services").select("*").order("id", { ascending: true });
      setServices(data || []);
      setLoading(false);
    };
    fetchServices();
  }, []);

  const getBenefits = (title: string) => {
    if (title.toLowerCase().includes("shock")) return benefitsMap["Shock and Soothe"];
    if (title.toLowerCase().includes("glow")) return benefitsMap["Glow and Go"];
    if (title.toLowerCase().includes("ultimate") || title.toLowerCase().includes("full")) return benefitsMap["Ultimate"];
    if (title.includes("Ice") && title.includes("Jacuzzi")) return benefitsMap["Shock and Soothe"];
    if (title.includes("Ice") && title.includes("Steam")) return benefitsMap["Glow and Go"];
    const key = Object.keys(benefitsMap).find(k => title.toLowerCase().includes(k.toLowerCase()));
    return benefitsMap[key || "default"];
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-[#1565C0] font-serif">Loading experiences...</div>;

  return (
    <main className="min-h-screen bg-[#E6F0FA] py-20 px-6 font-serif text-[#1E3A5F]">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-wide uppercase mb-4">
            Our Services
          </h1>
          <p className="text-lg text-[#2F4F6F] leading-relaxed">
            Science-backed recovery for body and mind
          </p>
          <div className="w-20 h-1 bg-[#1565C0] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="space-y-12">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="bg-white/90 backdrop-blur rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-transform duration-500 flex flex-col md:flex-row h-auto md:h-[26rem]"
            >
              
              {/* Image Section */}
              <div className="md:w-1/2 h-64 md:h-full relative shrink-0">
                {service.image_url ? (
                  <img 
                    src={service.image_url} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-50 flex items-center justify-center text-[#1565C0] font-bold">
                    CHILL THRIVE
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="md:w-1/2 p-10 flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-semibold text-[#1565C0]">{service.title}</h2>
                    {service.duration && (
                      <span className="text-xs font-bold text-[#1565C0] bg-[#E6F0FA] px-3 py-1 rounded-full whitespace-nowrap">
                        ⏱ {service.duration}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-[#2F4F6F] text-sm mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Benefits Section */}
                  <div className="mb-6">
                    <p className="text-xs font-bold text-[#3B5A7A] uppercase mb-2">Key Benefits</p>
                    <ul className="grid grid-cols-1 gap-2">
                      {getBenefits(service.title).map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-[#1E3A5F]">
                          <span className="text-green-500 font-bold">✓</span> {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Price & Button */}
                <div className="flex items-center justify-between border-t border-gray-200 pt-6 mt-2">
                  <div>
                    <p className="text-xs text-[#3B5A7A] font-bold mb-1">Price</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-[#1565C0]">₹{service.price}</span>
                      {service.original_price && (
                        <span className="text-lg text-gray-400 line-through">₹{service.original_price}</span>
                      )}
                    </div>
                  </div>
                  
                  <Link href={`/bookings?service=${encodeURIComponent(service.title)}`}>
                    <button className="bg-[#1565C0] text-white px-8 py-3 rounded-xl font-semibold text-sm hover:bg-[#2F4F6F] transition-colors shadow-lg">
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
}
