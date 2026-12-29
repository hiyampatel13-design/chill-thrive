import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import Logo from "./logo";

export default function Footer({ border = false }: { border?: boolean }) {
  return (
    <footer
      className={`bg-gradient-to-b from-[#F4F9FE] to-[#EAF2FA] text-[#1E3A5F] ${
        border ? "border-t border-[#D6EAF8]" : "border-t border-[#D6EAF8]/80"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
        {/* Top Section: Grid */}
        <div className="grid gap-10 sm:grid-cols-12 md:py-6">
          {/* 1st block: Logo */}
          <div className="space-y-4 sm:col-span-12 lg:col-span-5">
            <div className="flex items-center gap-3">
              <Logo />
              <span className="text-lg font-semibold tracking-wide text-[#0B2545]">
                Chill Thrive
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#2F4F6F] max-w-xs">
              Where Recovery Meets Resilience. Cold therapy, heat recovery, and mindful wellness in Surat.
            </p>
          </div>

          {/* 2nd block: Quick Links */}
          <div className="space-y-3 sm:col-span-6 md:col-span-6 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B2545]">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#2F4F6F]">
              <li><Link href="/" className="hover:text-[#1565C0] transition">Home</Link></li>
              <li><Link href="/services" className="hover:text-[#1565C0] transition">Services</Link></li>
              <li><Link href="/gallery" className="hover:text-[#1565C0] transition">Gallery</Link></li>
              <li><Link href="/founder" className="hover:text-[#1565C0] transition">Founder</Link></li>
              <li><Link href="/testimonials" className="hover:text-[#1565C0] transition">Testimonials</Link></li>
              <li><Link href="/awareness" className="hover:text-[#1565C0] transition">Awareness</Link></li>
              <li><Link href="/contact" className="hover:text-[#1565C0] transition">Contact</Link></li>
              <li><Link href="/bookings" className="hover:text-[#1565C0] transition">Book Now</Link></li>
            </ul>
          </div>

          {/* 3rd block: Contact & Social */}
          <div className="space-y-3 sm:col-span-6 md:col-span-6 lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0B2545]">
              Contact Us
            </h3>
            <ul className="space-y-2.5 text-sm text-[#2F4F6F]">
              <li className="flex items-center gap-2.5">
                <MapPin size={15} className="text-[#1565C0] shrink-0" aria-hidden="true" />
                <span>Surat, Gujarat</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-[#1565C0] shrink-0" aria-hidden="true" />
                <a href="tel:+919876543210" className="hover:text-[#1565C0] transition">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="text-[#1565C0] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="mailto:chill.thrive.bookingss.99@gmail.com"
                  className="hover:text-[#1565C0] transition break-all"
                >
                  chill.thrive.bookingss.99@gmail.com
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://www.instagram.com/chill.thrive?igsh=MXhpdDFkbHI5emNqOA=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#1565C0] hover:text-[#0B2545] transition"
              >
                <span>Instagram</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="https://youtube.com/@chillthrive?si=_dwLzRYi2huelTRx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#1565C0] hover:text-[#0B2545] transition"
              >
                <span>YouTube</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-[#D6EAF8] pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-[#2F4F6F] mt-10">
          <p>© {new Date().getFullYear()} Chill Thrive. All rights reserved.</p>
          <Link href="/admin" className="text-xs text-[#2F4F6F]/80 hover:text-[#1565C0] transition-colors">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
