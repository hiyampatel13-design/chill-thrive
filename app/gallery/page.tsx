"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";

export default function GalleryPage() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      const { data } = await supabase
        .from("gallery_images")
        .select("*")
        .order("id", { ascending: false });
      
      setImages(data || []);
      setLoading(false);
    };

    fetchImages();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">
        Gallery
      </h1>

      {loading ? (
        <div className="text-center text-blue-500">Loading gallery...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div
              key={img.id || index}
              className="overflow-hidden rounded-xl shadow-md"
            >
              {/* Using standard img tag to prevent errors with external URLs */}
              <img
                src={img.image_url}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-64 object-cover hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}