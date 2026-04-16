import Link from "next/link";
import { MapPin, Star, ArrowRight, Compass } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { allDestinations } from "./data";
import { allTours } from "../tours/data";

export const metadata = {
  title: "Destinations – City Tours UAE",
  description:
    "Explore Dubai, Abu Dhabi, Sharjah, and Ras Al Khaimah. Find the best tours, activities, and experiences in every corner of the UAE.",
};

export default function DestinationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* ── Hero ── */}
      <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-blue-300 text-xs font-semibold uppercase tracking-widest mb-2">
            Explore the UAE
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Destinations
          </h1>
          <p className="text-blue-100/70 text-sm max-w-xl">
            From the dunes of Dubai to the mountains of Ras Al Khaimah — discover
            the four Emirates where our tours operate and find the experiences that
            suit you.
          </p>
        </div>
      </div>

      {/* ── Destination cards ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {allDestinations.map((dest) => {
            const destTours = allTours.filter((t) => t.city === dest.name);
            const avgRating =
              destTours.length > 0
                ? (
                    destTours.reduce((sum, t) => sum + t.rating, 0) /
                    destTours.length
                  ).toFixed(1)
                : null;

            return (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Card header gradient */}
                <div
                  className={`bg-gradient-to-br ${dest.cardGradient} px-6 py-8 relative overflow-hidden`}
                >
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full border-2 border-white" />
                    <div className="absolute -right-2 -top-2 w-24 h-24 rounded-full border-2 border-white" />
                    <div className="absolute right-20 bottom-2 w-16 h-16 rounded-full border border-white" />
                  </div>

                  <div className="relative">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-white/70 text-xs font-medium uppercase tracking-widest mb-1">
                          {dest.country}
                        </p>
                        <h2 className="text-2xl font-bold text-white mb-1">
                          {dest.name}
                        </h2>
                        <p className="text-white/80 text-sm italic">
                          {dest.tagline}
                        </p>
                      </div>
                      <div className="bg-white/20 rounded-xl p-2.5 backdrop-blur-sm shrink-0">
                        <dest.Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Stats row */}
                    <div className="flex items-center gap-4 mt-5">
                      <div className="bg-white/20 rounded-lg px-3 py-1.5 backdrop-blur-sm">
                        <p className="text-white font-bold text-sm">
                          {dest.stats.tours}
                        </p>
                        <p className="text-white/70 text-[10px] uppercase tracking-wide">
                          available
                        </p>
                      </div>
                      {avgRating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                          <span className="text-white font-semibold text-sm">
                            {avgRating}
                          </span>
                          <span className="text-white/70 text-xs">avg rating</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-white/70" />
                        <span className="text-white/80 text-xs">
                          {dest.stats.bestFor}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card body */}
                <div className="px-6 py-5">
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {dest.shortDescription}
                  </p>

                  {/* Top highlights */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {dest.highlights.slice(0, 3).map((h) => (
                      <span
                        key={h.title}
                        className="inline-flex items-center gap-1 text-xs bg-slate-100 text-slate-600 rounded-full px-2.5 py-1"
                      >
                        <MapPin className="w-2.5 h-2.5 shrink-0" />
                        {h.title}
                      </span>
                    ))}
                    {dest.highlights.length > 3 && (
                      <span className="text-xs text-slate-400 py-1">
                        +{dest.highlights.length - 3} more
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-xs text-slate-400">
                      Best time:{" "}
                      <span className="text-slate-600 font-medium">
                        {dest.bestTimeToVisit.months}
                      </span>
                    </p>
                    <span className="flex items-center gap-1 text-sm font-semibold text-blue-700 group-hover:gap-2 transition-all">
                      Explore <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ── Why the UAE ── */}
        <div className="mt-16 bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl px-8 py-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">
            Why the UAE?
          </h2>
          <p className="text-blue-100/80 text-sm max-w-2xl mx-auto leading-relaxed mb-8">
            The UAE packs extraordinary variety into a small geography. Within two
            hours of Dubai you can be atop a 1,900-metre mountain, kayaking through
            ancient mangrove forests, diving in coral reefs, or exploring a UNESCO
            heritage district. Year-round sunshine, outstanding infrastructure, and
            some of the world's best hospitality make it one of the most rewarding
            destinations on earth.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { stat: "4", label: "Emirates" },
              { stat: "16+", label: "Tours available" },
              { stat: "4.8★", label: "Average rating" },
              { stat: "24/7", label: "Support" },
            ].map((item) => (
              <div key={item.label} className="bg-white/10 rounded-xl px-3 py-4">
                <p className="text-white font-bold text-xl">{item.stat}</p>
                <p className="text-blue-200/80 text-xs mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
