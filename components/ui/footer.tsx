import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        
        {/* Top Section: Logo & Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">Chill Thrive</h2>
            <p className="text-gray-600 mb-4 max-w-sm">
              Premium recovery therapies designed to rejuvenate your body and mind. 
              Book your session today and experience the difference.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/" className="hover:text-blue-600 transition">Home</Link></li>
              <li><Link href="/services" className="hover:text-blue-600 transition">Services</Link></li>
              <li><Link href="/book" className="hover:text-blue-600 transition">Book Now</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Contact Us</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Surat, Gujarat</li>
              <li>+91 98765 43210</li>
              <li>support@chillthrive.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section: Copyright & Admin Link */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Chill Thrive. All rights reserved.</p>
          
          <div className="flex gap-4 mt-4 md:mt-0 items-center">
            {/* Social Media Placeholders (Optional) */}
            <span className="hover:text-blue-600 cursor-pointer">Instagram</span>
            <span className="hover:text-blue-600 cursor-pointer">Twitter</span>
            
            {/* 🔐 THE ADMIN LOGIN LINK */}
            <Link 
              href="/admin" 
              className="ml-4 text-xs text-gray-300 hover:text-gray-500 transition-colors"
            >
              Admin Login
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}