"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      <div className="text-2xl font-bold">ChillThrive</div>
      <nav>
        <ul className="flex gap-6">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/services1">Services</Link></li>
          <li><Link href="/awareness">Awareness</Link></li>
          <li><Link href="/testimonials">Testimonials</Link></li>
          <li><Link href="/gallery">Gallery</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}
