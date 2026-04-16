import Link from "next/link";
import { Plane, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
                <Plane className="w-4 h-4 text-white" strokeWidth={2} />
              </div>
              <div className="leading-tight">
                <span className="font-bold text-white text-lg">City</span>
                <span className="font-bold text-blue-400 text-lg">Tours</span>
                <span className="block text-[10px] text-slate-500 font-medium -mt-0.5 tracking-widest uppercase">
                  UAE
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Your trusted partner for unforgettable tours and activities across
              the United Arab Emirates.
            </p>
            <a
              href="mailto:info@citytours.ae"
              className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              <Mail className="w-4 h-4" />
              info@citytours.ae
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Home",             href: "/" },
                { label: "All Tours",        href: "/tours" },
                { label: "Desert Safari",    href: "/tours?category=Desert+Safari" },
                { label: "City Tours",       href: "/tours?category=City+Tours" },
                { label: "Water Activities", href: "/tours?category=Water+Activities" },
                { label: "About Us",         href: "/about" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Destinations
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Dubai",          href: "/destinations/dubai" },
                { label: "Abu Dhabi",      href: "/destinations/abu-dhabi" },
                { label: "Sharjah",        href: "/destinations/sharjah" },
                { label: "Ras Al Khaimah", href: "/destinations/ras-al-khaimah" },
                { label: "All Destinations", href: "/destinations" },
              ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:info@citytours.ae" className="hover:text-white transition-colors">
                  info@citytours.ae
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0" />
                <a href="tel:+971569964924" className="hover:text-white transition-colors">
                  +971 56 996 4924
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Sarah Tower, Office No. 1, Maleha St, Muwaileh, Sharjah, UAE</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Open daily, 8am – 10pm GST</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} City Tours UAE. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-slate-300 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
