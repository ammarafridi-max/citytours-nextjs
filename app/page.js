import Link from "next/link";
import {
  Search, MapPin, Clock, Star, ShieldCheck, Tag, Smartphone, RefreshCw,
  Building2, Ship, Anchor, Sun, Waves, Landmark, Mountain, Palette,
  Wind, ArrowRight,
} from "lucide-react";
import { FaSun, FaWater, FaCity, FaShip, FaParachuteBox, FaMosque } from "react-icons/fa";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// ─── Data ────────────────────────────────────────────────────────────────────

const categories = [
  { Icon: FaSun,          title: "Desert Safari",    count: "24 tours", bg: "from-amber-400 to-orange-500" },
  { Icon: FaWater,        title: "Water Activities",  count: "18 tours", bg: "from-blue-400 to-cyan-500" },
  { Icon: FaCity,         title: "City Tours",        count: "32 tours", bg: "from-indigo-500 to-blue-600" },
  { Icon: FaShip,         title: "Yacht & Cruises",   count: "15 tours", bg: "from-sky-400 to-blue-500" },
  { Icon: FaParachuteBox, title: "Adventure Sports",  count: "21 tours", bg: "from-rose-400 to-red-500" },
  { Icon: FaMosque,       title: "Cultural Tours",    count: "19 tours", bg: "from-teal-400 to-emerald-500" },
];

const tours = [
  {
    Icon: Sun,
    title: "Evening Desert Safari with BBQ Dinner",
    location: "Dubai Desert",
    duration: "6 hours",
    rating: 4.9,
    reviews: 1842,
    price: 85,
    badge: "Best Seller",
    badgeColor: "bg-amber-400 text-amber-900",
    gradient: "from-amber-700 to-orange-800",
  },
  {
    Icon: Ship,
    title: "Dubai Marina Dhow Cruise",
    location: "Dubai Marina",
    duration: "2 hours",
    rating: 4.8,
    reviews: 967,
    price: 55,
    badge: "Popular",
    badgeColor: "bg-blue-100 text-blue-800",
    gradient: "from-blue-700 to-indigo-800",
  },
  {
    Icon: Building2,
    title: "Burj Khalifa At The Top + Dubai Frame",
    location: "Downtown Dubai",
    duration: "4 hours",
    rating: 4.7,
    reviews: 2103,
    price: 120,
    badge: "Top Rated",
    badgeColor: "bg-green-100 text-green-800",
    gradient: "from-slate-600 to-slate-800",
  },
  {
    Icon: Landmark,
    title: "Abu Dhabi Full Day City Tour",
    location: "Abu Dhabi",
    duration: "10 hours",
    rating: 4.8,
    reviews: 754,
    price: 95,
    badge: "Day Trip",
    badgeColor: "bg-purple-100 text-purple-800",
    gradient: "from-teal-700 to-cyan-800",
  },
  {
    Icon: Wind,
    title: "Skydiving Over The Palm Jumeirah",
    location: "Palm Jumeirah",
    duration: "3 hours",
    rating: 5.0,
    reviews: 421,
    price: 599,
    badge: "Thrilling",
    badgeColor: "bg-rose-100 text-rose-800",
    gradient: "from-sky-500 to-blue-700",
  },
  {
    Icon: Anchor,
    title: "Luxury Yacht Charter – Half Day",
    location: "Dubai Marina",
    duration: "4 hours",
    rating: 4.9,
    reviews: 318,
    price: 249,
    badge: "Luxury",
    badgeColor: "bg-yellow-100 text-yellow-800",
    gradient: "from-blue-500 to-indigo-700",
  },
];

const destinations = [
  { city: "Dubai",         tagline: "City of the Future", count: "80+ tours", gradient: "from-blue-900/80 to-blue-600/60",   bg: "from-blue-700 to-indigo-900",  Icon: Building2 },
  { city: "Abu Dhabi",     tagline: "The Capital",        count: "35+ tours", gradient: "from-teal-900/80 to-teal-600/60",   bg: "from-teal-700 to-emerald-900", Icon: Landmark },
  { city: "Sharjah",       tagline: "Cultural Capital",   count: "20+ tours", gradient: "from-amber-900/80 to-orange-700/60", bg: "from-orange-700 to-amber-900", Icon: Palette },
  { city: "Ras Al Khaimah",tagline: "Adventure Awaits",   count: "18+ tours", gradient: "from-green-900/80 to-green-700/60",  bg: "from-green-700 to-teal-900",   Icon: Mountain },
];

const whyUs = [
  { Icon: ShieldCheck, title: "Safe & Trusted",        desc: "All our tour guides are certified, vetted, and trained to the highest UAE standards." },
  { Icon: Tag,         title: "Best Price Guarantee",  desc: "Found it cheaper? We'll match it. No hidden fees, no surprises at checkout." },
  { Icon: Smartphone,  title: "Instant Confirmation",  desc: "Book online and receive instant confirmation with all the details you need." },
  { Icon: RefreshCw,   title: "Free Cancellation",     desc: "Plans change — cancel up to 24 hours before most tours for a full refund." },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    country: "United Kingdom",
    flag: "🇬🇧",
    text: "The desert safari was absolutely breathtaking! The team was professional, the food was amazing, and the dune bashing had us screaming with joy. Will definitely book again.",
    tour: "Evening Desert Safari",
  },
  {
    name: "Hiroshi Tanaka",
    country: "Japan",
    flag: "🇯🇵",
    text: "Seamless booking experience and an even better tour. The Dubai city tour guide knew everything and made the history of this incredible place come alive for us.",
    tour: "Dubai City Tour",
  },
  {
    name: "Priya Sharma",
    country: "India",
    flag: "🇮🇳",
    text: "Booked the yacht charter for my anniversary — it was perfect. Champagne, beautiful views of the Marina skyline, and a crew that treated us like royalty.",
    tour: "Luxury Yacht Charter",
  },
];

const stats = [
  { value: "50,000+", label: "Happy Travelers" },
  { value: "150+",    label: "Tour Experiences" },
  { value: "4.9",     label: "Average Rating" },
  { value: "10+",     label: "Years Experience" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRating({ rating }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}`}
        />
      ))}
    </span>
  );
}

function TourCard({ tour }) {
  const { Icon } = tour;
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100">
      {/* Gradient placeholder */}
      <div className={`relative h-52 bg-gradient-to-br ${tour.gradient} flex items-center justify-center overflow-hidden`}>
        <Icon className="w-20 h-20 text-white/20 group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full ${tour.badgeColor}`}>
          {tour.badge}
        </span>
        <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white text-sm font-medium bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-lg">
          <Clock className="w-3.5 h-3.5" /> {tour.duration}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="flex items-center gap-1.5 text-xs text-slate-400 font-medium uppercase tracking-wide mb-1">
          <MapPin className="w-3.5 h-3.5" /> {tour.location}
        </p>
        <h3 className="font-semibold text-slate-800 text-base leading-snug mb-3 group-hover:text-blue-700 transition-colors">
          {tour.title}
        </h3>
        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={tour.rating} />
          <span className="text-slate-700 text-sm font-semibold">{tour.rating}</span>
          <span className="text-slate-400 text-sm">({tour.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <span className="text-xs text-slate-400">From</span>
            <p className="text-xl font-bold text-blue-700">
              AED {Math.round(tour.price * 3.67).toLocaleString()}
              <span className="text-xs text-slate-400 font-normal ml-1">/ person</span>
            </p>
          </div>
          <button className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 -left-32 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-white/90 text-sm font-medium">
                Rated #1 Tour Operator in UAE — 50,000+ happy travellers
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight mb-6">
              Discover the{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Magic of UAE
              </span>
              <br />
              One Tour at a Time
            </h1>

            <p className="text-lg text-blue-100/80 mb-10 max-w-xl leading-relaxed">
              From golden desert safaris and luxury yacht cruises to iconic city
              sightseeing — we craft unforgettable experiences across Dubai, Abu
              Dhabi and beyond.
            </p>

            {/* Search bar */}
            <div className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 shadow-2xl shadow-blue-950/50 max-w-2xl">
              <div className="flex-1 flex items-center gap-3 px-4 py-2">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search tours, activities, destinations..."
                  className="flex-1 text-slate-700 placeholder-slate-400 text-sm outline-none bg-transparent"
                />
              </div>
              <div className="flex items-center gap-2 px-4 py-2 border-l border-slate-100">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <select className="text-slate-600 text-sm outline-none bg-transparent pr-6">
                  <option>All UAE</option>
                  <option>Dubai</option>
                  <option>Abu Dhabi</option>
                  <option>Sharjah</option>
                  <option>Ras Al Khaimah</option>
                </select>
              </div>
              <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm px-7 py-3 rounded-xl transition-colors">
                Search
              </button>
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap gap-2 mt-5">
              {["Desert Safari", "Burj Khalifa", "Yacht Charter", "Dhow Cruise"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-white/70 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full px-3 py-1 cursor-pointer transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Floating stats card */}
          <div className="absolute bottom-8 right-8 hidden lg:grid grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/20 backdrop-blur-sm">
            {stats.map((s) => (
              <div key={s.label} className="bg-white/5 hover:bg-white/10 transition-colors px-6 py-4 text-center">
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-blue-200 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats (mobile) ── */}
      <section className="lg:hidden bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-blue-200 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories ── */}
      <section id="categories" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-widest">
              Explore by Type
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              What Are You Looking For?
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(({ Icon, title, count, bg }) => (
              <a
                key={title}
                href="#tours"
                className="group bg-white rounded-2xl p-5 text-center shadow-sm hover:shadow-md border border-slate-100 hover:border-blue-200 transition-all hover:-translate-y-1"
              >
                <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${bg} flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="font-semibold text-slate-700 text-sm">{title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{count}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tours ── */}
      <section id="tours" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-blue-700 text-sm font-semibold uppercase tracking-widest">
                Hand-Picked For You
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
                Popular Tours & Activities
              </h2>
            </div>
            <Link
              href="/tours"
              className="flex items-center gap-1 text-blue-700 hover:text-blue-900 font-semibold text-sm self-start sm:self-auto"
            >
              View all tours <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => (
              <TourCard key={tour.title} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Destinations ── */}
      <section id="destinations" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-widest">
              Across the Emirates
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              Top Destinations
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {destinations.map(({ city, tagline, count, gradient, bg, Icon }) => (
              <a
                key={city}
                href="#tours"
                className={`group relative rounded-2xl overflow-hidden h-56 bg-gradient-to-br ${bg} flex flex-col justify-end p-5 cursor-pointer hover:shadow-xl transition-all hover:-translate-y-1`}
              >
                <div className={`absolute inset-0 bg-gradient-to-t ${gradient}`} />
                <Icon className="absolute top-5 right-5 w-10 h-10 text-white/25 group-hover:text-white/40 group-hover:scale-110 transition-all" />
                <div className="relative z-10">
                  <p className="text-white/70 text-xs font-medium mb-1">{tagline}</p>
                  <h3 className="text-white text-xl font-bold">{city}</h3>
                  <p className="text-white/60 text-xs mt-1">{count}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section id="about" className="py-20 bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-200 text-sm font-semibold uppercase tracking-widest">
              Why City Tours UAE
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              The Better Way to Explore
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/20 rounded-2xl p-6 transition-colors"
              >
                <div className="w-11 h-11 bg-white/15 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-widest">
              Traveller Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              What Our Guests Say
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm flex items-center gap-1.5">
                      {t.name}
                      <span>{t.flag}</span>
                    </p>
                    <p className="text-xs text-slate-400">{t.tour}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready for Your UAE Adventure?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Get exclusive deals and early access to new tours — straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3.5 rounded-xl text-slate-800 text-sm outline-none placeholder-slate-400"
            />
            <button
              type="submit"
              className="bg-amber-400 hover:bg-amber-500 text-amber-900 font-bold px-7 py-3.5 rounded-xl transition-colors whitespace-nowrap"
            >
              Get Deals
            </button>
          </form>
          <p className="text-blue-300 text-xs mt-4">No spam. Unsubscribe anytime.</p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
