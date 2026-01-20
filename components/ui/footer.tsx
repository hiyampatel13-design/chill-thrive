import Link from "next/link";

export default function Footer() {
  return (
<<<<<<< HEAD
    <footer className={`bg-gray-50 ${border ? "border-t border-gray-200" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        {/* Top Section: Grid */}
        <div className="grid gap-10 sm:grid-cols-12 md:py-12">
          {/* 1st block: Logo */}
          <div className="space-y-2 sm:col-span-12 lg:col-span-4">
            <div>
              <Logo />
            </div>
            <div className="text-sm text-gray-600">
              &copy; {new Date().getFullYear()} Chill Thrive - All rights reserved.
            </div>
          </div>

          {/* 2nd block: Quick Links */}
          <div className="space-y-2 sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-medium">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-blue-600 transition">Home</Link>
              </li>
              <li>
                <Link href="/services1" className="hover:text-blue-600 transition">Services</Link>
              </li>
              <li>
                <Link href="/founder" className="hover:text-blue-600 transition">Founder</Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-blue-600 transition">Testimonials</Link>
              </li>
              <li>
                <Link href="/awareness" className="hover:text-blue-600 transition">Awareness</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600 transition">Contact</Link>
              </li>
              <li>
                <Link href="/bookings" className="hover:text-blue-600 transition">Book Now</Link>
=======
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">
              Chill Thrive
            </h2>
            <p className="text-gray-600 mb-4 max-w-sm">
              Premium recovery therapies designed to rejuvenate your body and mind.
              Book your session today and experience the difference.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-blue-600 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="services1" className="hover:text-blue-600 transition">
                  Services
                </Link>
              </li>
              <li>
  <Link href="/awareness">Awareness</Link>
</li>
<li>
  <Link href="/contact">Contact</Link>
</li>

              <li>
                <Link href="/bookings" className="hover:text-blue-600 transition">
                  Book Now
                </Link>
>>>>>>> richa-changes
              </li>
            </ul>
          </div>

<<<<<<< HEAD
          {/* 3rd block: Company */}
          <div className="space-y-2 sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-medium">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>About us</li>
              <li>Diversity & Inclusion</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Financial statements</li>
            </ul>
          </div>

          {/* 4th block: Resources */}
          <div className="space-y-2 sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-medium">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Community</li>
              <li>Terms of service</li>
              <li>Report a vulnerability</li>
            </ul>
          </div>

          {/* 5th block: Contact & Social */}
          <div className="space-y-2 sm:col-span-6 md:col-span-3 lg:col-span-2">
            <h3 className="text-sm font-medium">Contact Us</h3>
=======
          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Contact Us</h3>
>>>>>>> richa-changes
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Surat, Gujarat</li>
              <li>+91 98765 43210</li>
              <li>chill.thrive.bookingss.99@gmail.com</li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-2 mt-2">
              <a href="#" aria-label="Instagram" className="text-blue-500 hover:text-blue-600 transition">Instagram</a>
              <a href="#" aria-label="YouTube" className="text-blue-500 hover:text-blue-600 transition">YouTube</a>
              <a href="#" aria-label="Github" className="text-blue-500 hover:text-blue-600 transition">Github</a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
<<<<<<< HEAD
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 mt-8">
          <p>© {new Date().getFullYear()} Chill Thrive. All rights reserved.</p>
          <Link href="/admin" className="ml-4 text-xs text-gray-300 hover:text-gray-500 transition-colors">
            Admin Login
          </Link>
=======
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">

          <p>© {new Date().getFullYear()} Chill Thrive. All rights reserved.</p>

          <div className="flex gap-4 mt-4 md:mt-0 items-center">

            {/* Social Links */}
            <a
              href="https://www.instagram.com/chill.thrive/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition"
            >
              Instagram
            </a>

            <a
  href="https://www.youtube.com/@ChillThrive/shorts"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-blue-600 transition"
>
  YouTube
</a>

            {/* Admin Login */}
            <Link
              href="/admin"
              className="ml-4 text-xs text-gray-300 hover:text-gray-500 transition-colors"
            >
              Admin Login
            </Link>
          </div>
>>>>>>> richa-changes
        </div>
      </div>
    </footer>
  );
}