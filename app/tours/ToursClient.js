"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search, MapPin, Clock, Star, SlidersHorizontal, X,
  ChevronDown, ArrowUpDown,
} from "lucide-react";
import {
  FaSun, FaWater, FaCity, FaShip, FaParachuteBox, FaMosque,
} from "react-icons/fa";
import { allTours } from "./data";

// ─── Data ─────────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { value: "all",               label: "All Categories" },
  { value: "Desert Safari",     label: "Desert Safari",    Icon: FaSun },
  { value: "Water Activities",  label: "Water Activities", Icon: FaWater },
  { value: "City Tours",        label: "City Tours",       Icon: FaCity },
  { value: "Yacht & Cruises",   label: "Yacht & Cruises",  Icon: FaShip },
  { value: "Adventure Sports",  label: "Adventure Sports", Icon: FaParachuteBox },
  { value: "Cultural Tours",    label: "Cultural Tours",   Icon: FaMosque },
];

const CITIES = [
  { value: "all",            label: "All UAE" },
  { value: "Dubai",          label: "Dubai" },
  { value: "Abu Dhabi",      label: "Abu Dhabi" },
  { value: "Sharjah",        label: "Sharjah" },
  { value: "Ras Al Khaimah", label: "Ras Al Khaimah" },
];

const DURATIONS = [
  { value: "all",   label: "Any Duration" },
  { value: "short", label: "Under 3 Hours" },
  { value: "half",  label: "Half Day (3–6 hrs)" },
  { value: "full",  label: "Full Day (7+ hrs)" },
];

const PRICES = [
  { value: "all",     label: "Any Price" },
  { value: "budget",  label: "Under AED 200" },
  { value: "mid",     label: "AED 200 – 500" },
  { value: "premium", label: "AED 500+" },
];

const SORT_OPTIONS = [
  { value: "popular",    label: "Most Popular" },
  { value: "rating",     label: "Highest Rated" },
  { value: "price-asc",  label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

// ─── Helper ───────────────────────────────────────────────────────────────────

function matchesDuration(durationHours, filter) {
  if (filter === "short") return durationHours < 3;
  if (filter === "half")  return durationHours >= 3 && durationHours <= 6;
  if (filter === "full")  return durationHours > 6;
  return true;
}

function matchesPrice(price, filter) {
  if (filter === "budget")  return price < 200;
  if (filter === "mid")     return price >= 200 && price <= 500;
  if (filter === "premium") return price > 500;
  return true;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterSection({ title, options, value, onChange }) {
  return (
    <div>
      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
        {title}
      </p>
      <div className="space-y-0.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
              value === opt.value
                ? "bg-blue-50 text-blue-700 font-semibold"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            {opt.Icon && <opt.Icon className="w-3.5 h-3.5 shrink-0" />}
            <span className="flex-1">{opt.label}</span>
            {value === opt.value && (
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function TourCard({ tour }) {
  const { CardIcon } = tour;
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100 flex flex-col"
    >
      {/* Image placeholder */}
      <div className={`relative h-48 bg-gradient-to-br ${tour.gradient} flex items-center justify-center overflow-hidden shrink-0`}>
        <CardIcon className="w-20 h-20 text-white/20 group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${tour.badgeColor}`}>
          {tour.badge}
        </span>
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs font-medium bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-lg">
          <Clock className="w-3 h-3" /> {tour.durationLabel}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="flex items-center gap-1 text-[11px] text-slate-400 font-medium uppercase tracking-wide mb-1">
          <MapPin className="w-3 h-3" /> {tour.location}
        </p>
        <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-2 group-hover:text-blue-700 transition-colors flex-1">
          {tour.title}
        </h3>
        <div className="flex items-center gap-1.5 mb-3">
          <span className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${i <= Math.round(tour.rating) ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}`}
              />
            ))}
          </span>
          <span className="text-slate-700 text-xs font-semibold">{tour.rating}</span>
          <span className="text-slate-400 text-xs">({tour.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-auto">
          <div>
            <p className="text-[10px] text-slate-400">From</p>
            <p className="text-lg font-bold text-blue-700 leading-tight">
              AED {tour.price.toLocaleString()}
              <span className="text-xs text-slate-400 font-normal ml-1">/ person</span>
            </p>
          </div>
          <span className="bg-blue-700 group-hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors">
            View Tour
          </span>
        </div>
      </div>
    </Link>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function ToursClient() {
  const searchParams = useSearchParams();
  const cityParam = searchParams.get("city");
  const categoryParam = searchParams.get("category");
  const validCity = CITIES.some((c) => c.value === cityParam) ? cityParam : "all";
  const validCategory = CATEGORIES.some((c) => c.value === categoryParam) ? categoryParam : "all";

  const [search, setSearch]               = useState("");
  const [category, setCategory]           = useState(validCategory);
  const [city, setCity]                   = useState(validCity);
  const [duration, setDuration]           = useState("all");
  const [priceRange, setPriceRange]       = useState("all");
  const [sortBy, setSortBy]               = useState("popular");
  const [mobileOpen, setMobileOpen]       = useState(false);

  const filtered = useMemo(() => {
    let result = [...allTours];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.location.toLowerCase().includes(q) ||
          t.city.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      );
    }

    if (category !== "all") result = result.filter((t) => t.category === category);
    if (city !== "all")     result = result.filter((t) => t.city === city);
    if (duration !== "all") result = result.filter((t) => matchesDuration(t.durationHours, duration));
    if (priceRange !== "all") result = result.filter((t) => matchesPrice(t.price, priceRange));

    result.sort((a, b) => {
      if (sortBy === "price-asc")  return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating")     return b.rating - a.rating;
      return b.reviews - a.reviews; // popular
    });

    return result;
  }, [search, category, city, duration, priceRange, sortBy]);

  // Active filter chips
  const activeFilters = [
    category !== "all"   && { key: "category",  label: CATEGORIES.find((c) => c.value === category)?.label,  clear: () => setCategory("all") },
    city !== "all"       && { key: "city",       label: city,                                                  clear: () => setCity("all") },
    duration !== "all"   && { key: "duration",   label: DURATIONS.find((d) => d.value === duration)?.label,    clear: () => setDuration("all") },
    priceRange !== "all" && { key: "priceRange", label: PRICES.find((p) => p.value === priceRange)?.label,     clear: () => setPriceRange("all") },
  ].filter(Boolean);

  const clearAll = () => {
    setCategory("all");
    setCity("all");
    setDuration("all");
    setPriceRange("all");
    setSearch("");
    setSortBy("popular");
  };

  const FiltersPanel = () => (
    <div className="space-y-6">
      <FilterSection title="Category"   options={CATEGORIES} value={category}   onChange={setCategory} />
      <div className="border-t border-slate-100" />
      <FilterSection title="Destination" options={CITIES}    value={city}       onChange={setCity} />
      <div className="border-t border-slate-100" />
      <FilterSection title="Duration"   options={DURATIONS}  value={duration}   onChange={setDuration} />
      <div className="border-t border-slate-100" />
      <FilterSection title="Price"      options={PRICES}     value={priceRange} onChange={setPriceRange} />

      {activeFilters.length > 0 && (
        <>
          <div className="border-t border-slate-100" />
          <button
            onClick={clearAll}
            className="w-full text-sm text-red-500 hover:text-red-700 font-medium py-2 border border-red-100 rounded-xl hover:bg-red-50 transition-colors"
          >
            Clear All Filters
          </button>
        </>
      )}
    </div>
  );

  return (
    <div className="flex flex-col flex-1 bg-slate-50">
      {/* ── Sticky search / sort bar ── */}
      <div className="sticky top-16 z-30 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 h-14">
            {/* Search */}
            <div className="flex-1 flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus-within:border-blue-400 focus-within:bg-white transition-all">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tours, locations, activities…"
                className="flex-1 text-sm text-slate-700 placeholder-slate-400 outline-none bg-transparent min-w-0"
              />
              {search && (
                <button onClick={() => setSearch("")} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort — desktop */}
            <div className="hidden sm:flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 hover:bg-white transition-colors cursor-pointer relative group">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm text-slate-600 outline-none bg-transparent cursor-pointer pr-1 appearance-none"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            </div>

            {/* Mobile filter button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 hover:bg-white transition-colors text-sm font-medium text-slate-600 relative"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
              {activeFilters.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-blue-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {activeFilters.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Active filter chips ── */}
      {activeFilters.length > 0 && (
        <div className="bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-medium">Active:</span>
            {activeFilters.map(({ key, label, clear }) => (
              <span
                key={key}
                className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full border border-blue-100"
              >
                {label}
                <button onClick={clear} className="hover:text-blue-900 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            <button
              onClick={clearAll}
              className="text-xs text-slate-400 hover:text-slate-600 underline ml-1 transition-colors"
            >
              Clear all
            </button>
          </div>
        </div>
      )}

      {/* ── Body ── */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex gap-8 flex-1">

        {/* ── Desktop sidebar ── */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sticky top-32">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                Filters
              </h2>
              {activeFilters.length > 0 && (
                <span className="text-xs bg-blue-600 text-white font-bold px-2 py-0.5 rounded-full">
                  {activeFilters.length}
                </span>
              )}
            </div>
            <FiltersPanel />
          </div>
        </aside>

        {/* ── Main content ── */}
        <main className="flex-1 min-w-0">
          {/* Results header */}
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-slate-800">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "tour" : "tours"} found
              {search && (
                <span className="text-slate-400"> for &ldquo;{search}&rdquo;</span>
              )}
            </p>

            {/* Sort — mobile */}
            <div className="sm:hidden flex items-center gap-1.5 text-sm text-slate-600">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm text-slate-600 outline-none bg-transparent"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          ) : (
            /* Empty state */
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                <Search className="w-7 h-7 text-slate-300" />
              </div>
              <h3 className="font-bold text-slate-700 text-lg mb-2">No tours found</h3>
              <p className="text-slate-400 text-sm max-w-xs mb-6">
                Try adjusting your filters or search term to find what you&apos;re looking for.
              </p>
              <button
                onClick={clearAll}
                className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* ── Mobile filter drawer ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Panel */}
          <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[90vw] bg-white shadow-2xl flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                Filters
              </h2>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-colors text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Sort (mobile only) */}
            <div className="px-5 py-4 border-b border-slate-100">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Sort By</p>
              <div className="space-y-0.5">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSortBy(opt.value)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                      sortBy === opt.value
                        ? "bg-blue-50 text-blue-700 font-semibold"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {opt.label}
                    {sortBy === opt.value && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter options */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <FiltersPanel />
            </div>

            {/* Footer CTA */}
            <div className="px-5 py-4 border-t border-slate-100">
              <button
                onClick={() => setMobileOpen(false)}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
              >
                Show {filtered.length} {filtered.length === 1 ? "Tour" : "Tours"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
