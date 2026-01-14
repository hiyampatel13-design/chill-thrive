"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabaseClient";

type Service = {
  id: number;
  title: string;
  price: number;
  original_price?: number;
  description: string;
  duration: string;
  image_url: string;
};

export default function ServicesManager() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({ 
    title: "", price: "", original_price: "", description: "", duration: "", image_url: "" 
  });

  useEffect(() => { fetchServices(); }, []);

  const fetchServices = async () => {
    const { data } = await supabase.from("services").select("*").order("id", { ascending: true });
    setServices(data || []);
    setLoading(false);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      if (!e.target.files || e.target.files.length === 0) return;
      const file = e.target.files[0];
      
      const filePath = `private/${Date.now()}-${file.name}`;
      
      const { error: uploadError } = await supabase.storage
        .from('Chill thrive images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('Chill thrive images').getPublicUrl(filePath);
      setFormData({ ...formData, image_url: data.publicUrl });
      alert("Image uploaded successfully!");
    } catch (error: any) { 
      alert("Upload failed: " + error.message); 
    } finally { setUploading(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { 
      title: formData.title,
      price: parseInt(formData.price),
      original_price: formData.original_price ? parseInt(formData.original_price) : null,
      description: formData.description,
      duration: formData.duration,
      image_url: formData.image_url
    };
    
    if (editingId) {
      const { error } = await supabase.from("services").update(payload).eq("id", editingId);
      if (error) alert(error.message);
      else setEditingId(null);
    } else {
      const { error } = await supabase.from("services").insert([payload]);
      if (error) alert(error.message);
    }
    
    fetchServices();
    setFormData({ title: "", price: "", original_price: "", description: "", duration: "", image_url: "" });
  };

  const startEdit = (s: Service) => {
    setEditingId(s.id);
    setFormData({ 
      title: s.title, 
      price: s.price.toString(), 
      original_price: s.original_price?.toString() || "",
      description: s.description, 
      duration: s.duration || "", 
      image_url: s.image_url || "" 
    });
  };

  if (loading) return <div className="p-10 text-sm text-gray-500">Loading Manager...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto bg-gray-100 min-h-screen">
      <h1 className="text-xl font-bold text-gray-800 mb-6">Manage Services & Combos</h1>
      
      {/* Form Section - Using bg-gray-50 (Light BG) */}
      <div className="bg-gray-50 p-5 rounded-xl shadow-sm border border-gray-200 mb-8">
        <h2 className="text-sm font-bold mb-3 text-gray-700 uppercase tracking-wide">{editingId ? "Edit Item" : "Add New Item"}</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input type="text" placeholder="Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="p-2 border rounded-lg text-sm" required />
          <input type="number" placeholder="Price" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="p-2 border rounded-lg text-sm" required />
          <input type="number" placeholder="Original Price" value={formData.original_price} onChange={e => setFormData({...formData, original_price: e.target.value})} className="p-2 border rounded-lg text-sm" />
          <input type="text" placeholder="Duration" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} className="p-2 border rounded-lg text-sm" />
          
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-gray-500 mb-1 block">Therapy Image</label>
            <input type="file" accept="image/*" onChange={handleUpload} className="w-full p-1.5 border rounded-lg text-xs bg-white" />
          </div>

          <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="p-2 border rounded-lg md:col-span-2 h-20 text-sm" />
          
          <button type="submit" disabled={uploading} className="bg-blue-600 text-white py-2 rounded-lg font-semibold text-sm md:col-span-2 hover:bg-blue-700 transition-all">
            {editingId ? "Update Item" : "Save Item"}
          </button>
        </form>
      </div>

      {/* List Section */}
      <div className="grid grid-cols-1 gap-3">
        {services.map(s => (
          <div key={s.id} className="bg-gray-50 p-3 rounded-lg border border-gray-200 flex justify-between items-center hover:bg-white transition-colors">
            <div className="flex gap-3 items-center">
              {s.image_url ? (
                <img src={s.image_url} className="w-12 h-12 rounded-md object-cover" alt={s.title} />
              ) : (
                <div className="w-12 h-12 bg-blue-50 rounded-md flex items-center justify-center text-[9px] text-blue-400 font-bold uppercase tracking-tighter">Combo</div>
              )}
              <div>
                {/* Title is smaller */}
                <h3 className="font-semibold text-gray-800 text-sm">{s.title}</h3>
                {/* Price is smaller as requested */}
                <p className="text-blue-600 text-sm font-medium">
                  ₹{s.price} 
                  {s.original_price && <span className="line-through text-gray-400 text-xs ml-2">₹{s.original_price}</span>}
                </p>
              </div>
            </div>
            <div className="flex gap-3 text-xs font-semibold">
              <button onClick={() => startEdit(s)} className="text-blue-600 hover:underline">Edit</button>
              <button onClick={async () => { if(confirm("Delete?")) { await supabase.from("services").delete().eq("id", s.id); fetchServices(); } }} className="text-red-500 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}