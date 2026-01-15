"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function AdminAwarenessPage() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    hero: { title: "", intro: "" },
    sections: [] as any[]
  });

  // 1. Fetch Data
  useEffect(() => {
    fetch("/api/awareness")
      .then((res) => res.json())
      .then((fetchedData) => {
        if (fetchedData.hero) setData(fetchedData);
      })
      .catch((err) => console.error(err));
  }, []);

  // 2. Helpers
  const handleHeroChange = (field: string, value: string) => {
    setData(prev => ({ ...prev, hero: { ...prev.hero, [field]: value } }));
  };

  const handleSectionChange = (index: number, field: string, value: string) => {
    const newSections = [...data.sections];
    newSections[index] = { ...newSections[index], [field]: value };
    setData(prev => ({ ...prev, sections: newSections }));
  };

  // --- NEW: Add Section Function ---
  const handleAddSection = () => {
    const newSlug = `section-${Date.now()}`; // Unique ID based on time
    const newSection = {
      id: null, // Temp ID
      slug: newSlug,
      title: "New Section Title",
      desc: "Add your description here...",
      video: ""
    };
    setData(prev => ({ ...prev, sections: [...prev.sections, newSection] }));
  };

  // --- NEW: Delete Section Function (UI Only) ---
  const handleDeleteSection = async (index: number) => {
    if(!confirm("Are you sure you want to remove this card? (You must click Save to make it permanent)")) return;
    
    const newSections = data.sections.filter((_, i) => i !== index);
    setData(prev => ({ ...prev, sections: newSections }));
    // Note: To permanently delete from DB, we would need a separate API call, 
    // but for now this removes it from the list so it won't be updated.
  };

  // 3. Save
  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/awareness", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) alert("Changes saved!");
      else alert("Failed to save.");
    } catch (error) {
      console.error(error);
      alert("Error saving.");
    } finally {
      setLoading(false);
    }
  };

  if (!data.sections) return <div className="p-10">Loading...</div>;

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 pb-32">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-6 sticky top-0 bg-gray-50 z-10 py-4">
        <div>
          <h1 className="text-3xl font-bold text-blue-900">Edit Awareness Page</h1>
          <p className="text-gray-500 mt-1">Add or edit sections below.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold shadow-lg transition-colors disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Hero Section */}
      <section className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Intro Section</h2>
        <div className="grid gap-6">
          <input
            type="text"
            value={data.hero.title}
            onChange={(e) => handleHeroChange("title", e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Page Title"
          />
          <textarea
            rows={3}
            value={data.hero.intro}
            onChange={(e) => handleHeroChange("intro", e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Intro Description"
          />
        </div>
      </section>

      {/* Dynamic Sections List */}
      <div className="space-y-6">
        {data.sections.map((section, index) => (
          <motion.section 
            key={section.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative group"
          >
            {/* Delete Button (Top Right) */}
            <button 
              onClick={() => handleDeleteSection(index)}
              className="absolute top-4 right-4 text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition"
              title="Remove Section"
            >
              🗑️
            </button>

            <div className="mb-4">
              <span className="text-xs font-mono bg-blue-50 text-blue-700 px-2 py-1 rounded">
                #{index + 1}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <input
                  type="text"
                  value={section.title}
                  onChange={(e) => handleSectionChange(index, "title", e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg font-bold text-lg"
                  placeholder="Section Title (e.g., Yoga)"
                />
                <textarea
                  rows={4}
                  value={section.desc}
                  onChange={(e) => handleSectionChange(index, "desc", e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Description..."
                />
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <label className="block text-sm font-medium text-gray-700 mb-1">Video Link (Path)</label>
                <input
                  type="text"
                  value={section.video || ""}
                  onChange={(e) => handleSectionChange(index, "video", e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg bg-white mb-2"
                  placeholder="/awareness/video.mp4"
                />
                {/* Preview Box */}
                <div className="w-full h-32 bg-black rounded-lg overflow-hidden flex items-center justify-center text-gray-500 text-xs">
                    {section.video ? (
                       <video src={section.video} className="w-full h-full object-cover opacity-60" muted loop />
                    ) : "No Video Preview"}
                </div>
              </div>
            </div>
          </motion.section>
        ))}
      </div>

      {/* Add New Button */}
      <button
        onClick={handleAddSection}
        className="w-full py-4 border-2 border-dashed border-gray-300 text-gray-500 rounded-xl hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all font-semibold flex items-center justify-center gap-2"
      >
        <span>+</span> Add New Card
      </button>

    </div>
  );
}