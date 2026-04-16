"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Plane, Mail, ChevronDown, ArrowRight,
  Sun, Waves, Building2, Ship, Wind, Landmark,
  MapPin, Star,
} from "lucide-react";
import { FaSun, FaWater, FaCity, FaShip, FaParachuteBox, FaMosque } from "react-icons/fa";

// ─── Static data for mega menus ───────────────────────────────────────────────

const TOUR_CATEGORIES = [
  { Icon: FaSun,          label: "Desert Safari",    href: "/tours?category=Desert+Safari",    desc: "Dune bashing, camps & sunsets" },
  { Icon: FaWater,        label: "Water Activities",  href: "/tours?category=Water+Activities",  desc: "Kayaking, jet ski & snorkelling" },
  { Icon: FaCity,         label: "City Tours",        href: "/tours?category=City+Tours",        desc: "Skylines, souks & landmarks" },
  { Icon: FaShip,         label: "Yacht & Cruises",   href: "/tours?category=Yacht+%26+Cruises", desc: "Marina, Creek & open sea" },
  { Icon: FaParachuteBox, label: "Adventure Sports",  href: "/tours?category=Adventure+Sports",  desc: "Skydiving, ziplines & 4x4" },
  { Icon: FaMosque,       label: "Cultural Tours",    href: "/tours?category=Cultural+Tours",    desc: "Heritage, mosques & history" },
];

const FEATURED_TOURS = [
  {
    slug: "evening-desert-safari-with-bbq-dinner",
    title: "Evening Desert Safari with BBQ Dinner",
    badge: "Best Seller",
    badgeColor: "bg-amber-400 text-amber-900",
    rating: 4.9,
    price: 312,
    gradient: "from-amber-700 to-orange-800",
    Icon: Sun,
  },
  {
    slug: "dubai-marina-dhow-cruise",
    title: "Dubai Marina Dhow Cruise",
    badge: "Popular",
    badgeColor: "bg-blue-100 text-blue-800",
    rating: 4.8,
    price: 180,
    gradient: "from-blue-700 to-indigo-800",
    Icon: Ship,
  },
  {
    slug: "sheikh-zayed-grand-mosque-abu-dhabi-tour",
    title: "Sheikh Zayed Grand Mosque Tour",
    badge: "Top Rated",
    badgeColor: "bg-green-100 text-green-800",
    rating: 4.9,
    price: 220,
    gradient: "from-emerald-600 to-teal-700",
    Icon: Landmark,
  },
];

const DESTINATIONS = [
  {
    slug: "dubai",
    name: "Dubai",
    tagline: "Skyscrapers & desert dunes",
    tours: 10,
    gradient: "from-blue-600 to-indigo-700",
    Icon: Building2,
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    tagline: "Mosques, museums & Formula 1",
    tours: 4,
    gradient: "from-emerald-600 to-teal-700",
    Icon: Landmark,
  },
  {
    slug: "sharjah",
    name: "Sharjah",
    tagline: "UAE's cultural capital",
    tours: 1,
    gradient: "from-orange-600 to-amber-700",
    Icon: Landmark,
  },
  {
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    tagline: "Mountains, wadis & adventure",
    tours: 1,
    gradient: "from-green-600 to-teal-700",
    Icon: Wind,
  },
];

// ─── Mega menu panels ─────────────────────────────────────────────────────────

function ToursMegaMenu() {
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-[780px] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
      <div className="grid grid-cols-5">
        {/* Categories — left 3 cols */}
        <div className="col-span-3 p-6 border-r border-slate-100">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
            Browse by Category
          </p>
          <div className="grid grid-cols-2 gap-1">
            {TOUR_CATEGORIES.map(({ Icon, label, href, desc }) => (
              <Link
                key={label}
                href={href}
                className="flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-blue-50 group transition-colors"
              >
                <div className="w-8 h-8 bg-blue-50 group-hover:bg-blue-100 rounded-lg flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors leading-tight">
                    {label}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <Link
              href="/tours"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
            >
              View all tours <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Featured tours — right 2 cols */}
        <div className="col-span-2 p-6 bg-slate-50">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
            Featured
          </p>
          <div className="space-y-3">
            {FEATURED_TOURS.map((tour) => (
              <Link
                key={tour.slug}
                href={`/tours/${tour.slug}`}
                className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white group transition-colors"
              >
                <div
                  className={`bg-gradient-to-br ${tour.gradient} w-9 h-9 rounded-lg flex items-center justify-center shrink-0`}
                >
                  <tour.Icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 group-hover:text-blue-700 leading-snug transition-colors line-clamp-2">
                    {tour.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span
                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${tour.badgeColor}`}
                    >
                      {tour.badge}
                    </span>
                    <span className="flex items-center gap-0.5 text-xs text-slate-400">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      {tour.rating}
                    </span>
                  </div>
                </div>
                <p className="text-xs font-bold text-blue-700 shrink-0">
                  AED {tour.price}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DestinationsMegaMenu() {
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-[640px] bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
      <div className="p-6">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
          Explore by Destination
        </p>
        <div className="grid grid-cols-2 gap-3">
          {DESTINATIONS.map((dest) => (
            <Link
              key={dest.slug}
              href={`/destinations/${dest.slug}`}
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/50 group transition-all"
            >
              <div
                className={`bg-gradient-to-br ${dest.gradient} w-10 h-10 rounded-xl flex items-center justify-center shrink-0`}
              >
                <dest.Icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                  {dest.name}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">{dest.tagline}</p>
                <p className="text-[10px] text-blue-500 font-medium mt-1">
                  {dest.tours} {dest.tours === 1 ? "tour" : "tours"}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-5 pt-4 border-t border-slate-100">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
          >
            All destinations <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── Main navbar ──────────────────────────────────────────────────────────────

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(null); // "tours" | "destinations" | null
  const navRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16" ref={navRef}>

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            onClick={() => setOpenMenu(null)}
          >
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-md">
              <Plane className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-blue-700 text-lg tracking-tight">City</span>
              <span className="font-bold text-slate-800 text-lg tracking-tight">Tours</span>
              <span className="block text-[10px] text-slate-400 font-medium -mt-0.5 tracking-widest uppercase">
                UAE
              </span>
            </div>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-1 relative">

            {/* Tours */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("tours")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  openMenu === "tours"
                    ? "text-blue-700 bg-blue-50"
                    : "text-slate-600 hover:text-blue-700 hover:bg-blue-50"
                }`}
              >
                Tours
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "tours" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openMenu === "tours" && <ToursMegaMenu />}
            </div>

            {/* Destinations */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("destinations")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  openMenu === "destinations"
                    ? "text-blue-700 bg-blue-50"
                    : "text-slate-600 hover:text-blue-700 hover:bg-blue-50"
                }`}
              >
                Destinations
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === "destinations" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openMenu === "destinations" && <DestinationsMegaMenu />}
            </div>

            {/* Plain links */}
            {[
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpenMenu(null)}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a
              href="mailto:info@citytours.ae"
              className="hidden sm:flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-700 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>info@citytours.ae</span>
            </a>
            <Link
              href="/tours"
              onClick={() => setOpenMenu(null)}
              className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors shadow-sm shadow-blue-200"
            >
              Book a Tour
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
