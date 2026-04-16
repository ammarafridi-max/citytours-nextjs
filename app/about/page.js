import Link from "next/link";
import {
  ShieldCheck, Tag, Smartphone, RefreshCw, Users, Award, Globe,
  MapPin, Mail, Phone, Star, Heart, Compass, ArrowRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "About Us – City Tours UAE",
  description:
    "Learn about City Tours UAE — our story, mission, and the team dedicated to creating unforgettable experiences across the Emirates.",
};

const stats = [
  { value: "50,000+", label: "Happy Travellers",   Icon: Users },
  { value: "150+",    label: "Tour Experiences",   Icon: Compass },
  { value: "4.9",     label: "Average Rating",     Icon: Star },
  { value: "10+",     label: "Years in Business",  Icon: Award },
];

const values = [
  {
    Icon: Heart,
    title: "Passion for Travel",
    desc: "We genuinely love the UAE and share that passion in every tour we run. Our guides aren't just staff — they're enthusiasts.",
  },
  {
    Icon: ShieldCheck,
    title: "Safety First",
    desc: "Every activity is risk-assessed, every guide is certified, and every vehicle is insured. Your safety is never compromised.",
  },
  {
    Icon: Globe,
    title: "Authentic Experiences",
    desc: "We go beyond the tourist trail. We connect you with real culture, real people, and the true spirit of the Emirates.",
  },
  {
    Icon: Tag,
    title: "Transparent Pricing",
    desc: "No hidden fees, no last-minute add-ons. What you see is what you pay — with our best-price guarantee backing you up.",
  },
  {
    Icon: Smartphone,
    title: "Seamless Booking",
    desc: "From first click to tour completion, we've built a booking experience that's simple, fast, and fully confirmed instantly.",
  },
  {
    Icon: RefreshCw,
    title: "Flexibility",
    desc: "Plans change — we get it. Free cancellation on most tours up to 24 hours before departure, no questions asked.",
  },
];

const team = [
  { name: "Ahmed Al Mansouri", role: "Founder & CEO",          initial: "A", gradient: "from-blue-600 to-blue-800" },
  { name: "Fatima Al Zaabi",   role: "Head of Operations",     initial: "F", gradient: "from-teal-600 to-teal-800" },
  { name: "James Cooper",      role: "Lead Tour Guide, Dubai", initial: "J", gradient: "from-indigo-600 to-indigo-800" },
  { name: "Nour El Sayed",     role: "Customer Experience",    initial: "N", gradient: "from-purple-600 to-purple-800" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col">
      <Navbar />

      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span className="inline-block text-blue-300 text-sm font-semibold uppercase tracking-widest mb-3">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            About City Tours UAE
          </h1>
          <p className="text-blue-100/80 text-lg max-w-2xl mx-auto leading-relaxed">
            We started with a simple belief: that every person who visits the UAE deserves an
            experience that goes beyond the ordinary. Since 2014, we&apos;ve been turning that
            belief into reality — one tour at a time.
          </p>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-blue-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map(({ value, label, Icon }) => (
            <div key={label} className="text-center">
              <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-xs text-blue-200 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Story ── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-blue-700 text-sm font-semibold uppercase tracking-widest">
                Who We Are
              </span>
              <h2 className="text-3xl font-bold text-slate-800 mt-2 mb-5">
                Born in the UAE, Built for the World
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  City Tours UAE was founded in Sharjah in 2014 by a group of travel enthusiasts
                  who saw a gap in the market: too many tour operators were offering cookie-cutter
                  experiences that didn&apos;t capture the real magic of the Emirates.
                </p>
                <p>
                  We set out to build something different — a company that combines local expertise
                  with international service standards, making every guest feel like a VIP regardless
                  of their budget or background.
                </p>
                <p>
                  Today we operate across all seven Emirates, offering over 150 curated experiences
                  ranging from intimate cultural walking tours to adrenaline-fuelled desert adventures
                  and luxury yacht charters.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 mt-7 bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm"
              >
                Get in Touch <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Visual card */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { bg: "from-blue-700 to-indigo-900",    icon: "🏙️", label: "Dubai" },
                { bg: "from-teal-700 to-emerald-900",   icon: "🕌", label: "Abu Dhabi" },
                { bg: "from-amber-700 to-orange-900",   icon: "🏜️", label: "Desert" },
                { bg: "from-sky-600 to-blue-800",       icon: "🛥️", label: "Cruises" },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`bg-gradient-to-br ${item.bg} rounded-2xl h-32 flex flex-col items-center justify-center gap-2`}
                >
                  <span className="text-3xl">{item.icon}</span>
                  <span className="text-white/80 text-xs font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission / Vision ── */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
            <div className="w-11 h-11 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Compass className="w-5 h-5 text-blue-700" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              To be the most trusted and beloved tour operator in the UAE — delivering safe,
              authentic, and unforgettable experiences that inspire a deeper love for this
              extraordinary country and its culture.
            </p>
          </div>
          <div className="bg-blue-700 text-white rounded-2xl p-8 shadow-sm">
            <div className="w-11 h-11 bg-white/15 rounded-xl flex items-center justify-center mb-4">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Our Vision</h3>
            <p className="text-blue-100 leading-relaxed text-sm">
              A UAE where every visitor leaves with a story worth telling — and every local
              rediscovers the wonder of the place they call home. We envision a world connected
              through shared experiences and mutual understanding.
            </p>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-widest">
              What Drives Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              Our Core Values
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-md hover:border-blue-100 transition-all"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-700 text-sm font-semibold uppercase tracking-widest">
              The People Behind the Magic
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              Meet the Team
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map(({ name, role, initial, gradient }) => (
              <div key={name} className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold text-xl mb-4`}>
                  {initial}
                </div>
                <p className="font-semibold text-slate-800 text-sm">{name}</p>
                <p className="text-xs text-slate-400 mt-1">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 bg-gradient-to-r from-blue-800 to-indigo-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore the UAE?</h2>
          <p className="text-blue-100 mb-8">
            Browse our full collection of tours or reach out — we&apos;d love to help you
            plan the perfect itinerary.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#tours"
              className="flex items-center justify-center gap-2 bg-white text-blue-800 font-semibold px-7 py-3.5 rounded-xl hover:bg-blue-50 transition-colors text-sm"
            >
              Browse Tours <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/20 transition-colors text-sm"
            >
              <Mail className="w-4 h-4" /> Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
