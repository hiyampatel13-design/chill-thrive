"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";

export default function TestimonialsPage() {
  // 1. State to hold the data from the database
  const [testimonials, setTestimonials] = useState<any[]>([]);

  // 2. Fetch data when the page loads
  useEffect(() => {
    const fetchTestimonials = async () => {
      const { data } = await supabase
        .from("testimonials")
        .select("*")
        .order("id", { ascending: false }); // Newest first
      
      setTestimonials(data || []);
    };

    fetchTestimonials();
  }, []);

  return (
    <div className="min-h-screen bg-blue-50 px-4 py-16">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-center text-blue-900 mb-12">
          What Our Clients Say
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 3. Map over the fetched data instead of the static list */}
          {testimonials.map((t, index) => (
            <div
              key={t.id || index}
              className="bg-white p-6 rounded-2xl shadow-md"
            >
              <p className="text-gray-600 mb-4">“{t.feedback}”</p>
              <h3 className="font-semibold text-blue-800">{t.name}</h3>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}