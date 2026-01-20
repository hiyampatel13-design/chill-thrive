"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      {/* Explicitly set logo color to black to fix the color change issue */}
      <div className="text-2xl font-bold text-black">
        ChillThrive
      </div>

      <nav>
        <ul className="flex gap-6 items-center">
          <li><Link href="/" className="hover:text-blue-600 transition">Home</Link></li>
          <li><Link href="/services1" className="hover:text-blue-600 transition">Services</Link></li>
          <li><Link href="/awareness" className="hover:text-blue-600 transition">Awareness</Link></li>
          <li><Link href="/testimonials" className="hover:text-blue-600 transition">Testimonials</Link></li>
          <li><Link href="/gallery" className="hover:text-blue-600 transition">Gallery</Link></li>
          <li><Link href="/contact" className="hover:text-blue-600 transition">Contact</Link></li>
          {/* Founder link added here */}
          <li><Link href="/founder" className="hover:text-blue-600 transition">Founder</Link></li>
          <li>
            <Link 
              href="/bookings" 
              className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition shadow-md inline-block"
            >
              Book Now
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
