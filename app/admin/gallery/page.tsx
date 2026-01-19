"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/utils/supabaseClient";

export default function AdminGallery() {
  const [images, setImages] = useState<any[]>([]);
  const [newUrl, setNewUrl] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    const { data } = await supabase
      .from("gallery_images")
      .select("*")
      .order("id", { ascending: false });
    setImages(data || []);
    setLoading(false);
  };

  const addImage = async () => {
    if (!newUrl) return alert("Please enter an image URL!");
    
    const { error } = await supabase
      .from("gallery_images")
      .insert([{ image_url: newUrl }]);

    if (error) {
      alert("Error adding image: " + error.message);
    } else {
      setNewUrl("");
      fetchImages();
    }
  };

  const deleteImage = async (id: number) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    await supabase.from("gallery_images").delete().match({ id });
    fetchImages();
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-blue-900 mb-8">Manage Gallery</h1>
      
      {/* Add Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8 flex gap-3 border border-gray-100">
        <input 
          className="border p-3 rounded-lg w-full outline-none focus:ring-2 ring-blue-100" 
          placeholder="Paste Image URL here..." 
          value={newUrl} 
          onChange={e => setNewUrl(e.target.value)} 
        />
        <button 
          onClick={addImage} 
          className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition"
        >
          Add
        </button>
      </div>

      {/* Grid Display */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {loading ? <p>Loading...</p> : images.map((img) => (
          <div key={img.id} className="relative group rounded-lg overflow-hidden border shadow-sm">
            <img src={img.image_url} className="w-full h-40 object-cover" alt="Gallery Item" />
            <button 
              onClick={() => deleteImage(img.id)} 
              className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition shadow-sm"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}