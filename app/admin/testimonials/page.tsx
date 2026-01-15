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
    <div className="p-8">
      <h1 className="text-3xl font-bold text-blue-900 mb-8">Manage Testimonials</h1>
      
      {/* Input Form */}
      <div className="bg-white p-6 rounded-lg shadow mb-8 border">
        <h2 className="font-bold mb-4">Add New Review</h2>
        <div className="flex gap-4 mb-2">
          <input className="border p-2 rounded w-1/3" placeholder="Client Name" value={newName} onChange={e => setNewName(e.target.value)} />
          <input className="border p-2 rounded w-2/3" placeholder="Feedback" value={newFeedback} onChange={e => setNewFeedback(e.target.value)} />
        </div>
        <button onClick={addTestimonial} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Add Review</button>
      </div>

      {/* List of Reviews */}
      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <p className="font-bold text-blue-900">{t.name}</p>
              <p className="text-gray-600 text-sm">{t.feedback}</p>
            </div>
            <button onClick={() => deleteTestimonial(t.id)} className="text-red-500 font-bold border px-3 py-1 rounded hover:bg-red-50">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}