import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <Link href="/" className="text-xl font-bold text-blue-600">
          Chill Thrive
        </Link>

        <nav className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/services1" className="hover:text-blue-600">Services</Link>
          <Link href="/founder" className="hover:text-blue-600">Founder</Link>
          <Link href="/testimonials" className="hover:text-blue-600">Testimonials</Link>
          <Link href="/gallery" className="hover:text-blue-600">Gallery</Link>
        </nav>

        <Link
          href="/bookings"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Book Now
        </Link>
      </div>
    </header>
  );
}
