import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT: Logo + Brand */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/gallery/logo.jpeg"
            alt="Chill Thrive Logo"
            width={36}
            height={36}
            className="object-contain"
          />
          <span className="text-xl font-semibold text-blue-600">
            Chill Thrive
          </span>
        </Link>

        {/* CENTER: Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700">
          <Link href="/">Home</Link>
          <Link href="/services1">Services</Link>
          <Link href="/founder">Founder</Link>
          <Link href="/testimonials">Testimonials</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/awareness">Awareness</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* RIGHT: Book Now button (ONLY ONE) */}
        <Link
          href="/bookings"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Book Now
        </Link>
      </div>
    </header>
  );
}
