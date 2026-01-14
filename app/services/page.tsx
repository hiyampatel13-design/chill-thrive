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

  if (loading) return <div className="p-10 text-center text-blue-600">Loading experiences...</div>;

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header - Made smaller and cleaner */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-blue-900 mb-3">OUR SERVICES</h1>
          <p className="text-gray-500 text-sm tracking-wide uppercase">Science-backed recovery for body and mind</p>
        </div>

        <div className="space-y-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col md:flex-row border border-gray-100"
            >
              
              {/* Image Section - Left Side */}
              <div className="md:w-1/2 h-64 md:h-auto relative">
                {service.image_url ? (
                  <img 
                    src={service.image_url} 
                    alt={service.title} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-blue-50 flex items-center justify-center text-blue-300 font-bold">
                    COMBO PACK
                  </div>
                )}
              </div>

              {/* Content Section - Right Side */}
              <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-blue-900 mb-2">{service.title}</h2>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">{service.description}</p>
                
                {service.duration && (
                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded">
                      ⏱ {service.duration}
                    </span>
                  </div>
                )}

                {/* Price & Action Section */}
                <div className="flex items-center justify-between mt-auto border-t border-gray-100 pt-6">
                  <div>
                    <p className="text-xs text-gray-400 font-bold mb-1">PRICE</p>
                    <div className="flex items-baseline gap-2">
                      {/* Price is now much smaller (text-3xl instead of huge) */}
                      <span className="text-3xl font-bold text-blue-600">₹{service.price}</span>
                      {service.original_price && (
                        <span className="text-lg text-gray-300 line-through">₹{service.original_price}</span>
                      )}
                    </div>
                  </div>
                  
                  <Link href={`/book?id=${service.id}`}>
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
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