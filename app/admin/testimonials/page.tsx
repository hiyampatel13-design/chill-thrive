"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/utils/supabaseClient";

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [newName, setNewName] = useState("");
  const [newFeedback, setNewFeedback] = useState("");

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    const { data } = await supabase.from("testimonials").select("*").order("id", { ascending: false });
    setTestimonials(data || []);
  };

  const addTestimonial = async () => {
    if (!newName || !newFeedback) return alert("Fill in both fields!");
    await supabase.from("testimonials").insert([{ name: newName, feedback: newFeedback }]);
    setNewName("");
    setNewFeedback("");
    fetchTestimonials();
  };

  const deleteTestimonial = async (id: number) => {
    if (!confirm("Delete this review?")) return;
    await supabase.from("testimonials").delete().match({ id });
    fetchTestimonials();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-6">Testimonial Management</h1>
      
      {/* Input Form Refined */}
      <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8 shadow-inner">
        <h2 className="text-sm font-bold mb-4 text-slate-700 uppercase">Add New Entry</h2>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <input 
            className="border p-3 rounded-lg w-full md:w-1/3 outline-none focus:ring-2 focus:ring-blue-200" 
            placeholder="Client Name" 
            value={newName} 
            onChange={e => setNewName(e.target.value)} 
          />
          <input 
            className="border p-3 rounded-lg w-full md:w-2/3 outline-none focus:ring-2 focus:ring-blue-200" 
            placeholder="Feedback content..." 
            value={newFeedback} 
            onChange={e => setNewFeedback(e.target.value)} 
          />
        </div>
        <button 
          onClick={addTestimonial} 
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100"
        >
          Post Review
        </button>
      </div>

      {/* List Display */}
      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex justify-between items-center hover:shadow-md transition">
            <div>
              <p className="font-bold text-blue-900">{t.name}</p>
              <p className="text-slate-500 text-sm italic mt-1">"{t.feedback}"</p>
            </div>
            <button 
              onClick={() => deleteTestimonial(t.id)} 
              className="text-red-500 font-bold px-4 py-2 rounded-lg hover:bg-red-50 transition"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}