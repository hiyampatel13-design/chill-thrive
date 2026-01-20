"use client";
import { useState, useEffect } from "react";

export default function AdminLoginPage() {
  // This defines the 'password' name that the terminal says is missing
  const [password, setPassword] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "chilladmin2026") {
      // 1. Set the secure session cookie
      document.cookie = "isAdmin=true; path=/; SameSite=Lax; max-age=3600";
      // 2. FORCE REFRESH to sub-page to trigger the Layout sidebar
      window.location.href = "/admin/bookings"; 
    } else {
      alert("Incorrect Password!");
    }
  };

  if (!mounted) return null; // Prevents hydration error

  return (
    <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-slate-200">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black text-slate-900 italic">Chill<span className="text-blue-600">Thrive</span></h1>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2">Management Portal</p>
      </div>
      <form onSubmit={handleLogin} className="space-y-6">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-blue-500 outline-none text-black text-center font-bold text-lg bg-white"
          placeholder="Enter Master Password"
          required
        />
        <button type="submit" className="w-full bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 font-black transition-all shadow-lg">
          Enter Dashboard
        </button>
      </form>
    </div>// deployment-v3-final-fix
  );
}