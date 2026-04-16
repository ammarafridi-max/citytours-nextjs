import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin, Clock, Star, ArrowRight, CheckCircle2, Calendar,
  Car, Lightbulb, Users, ChevronRight,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { allDestinations } from "../data";
import { allTours } from "../../tours/data";

export async function generateStaticParams() {
  return allDestinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const dest = allDestinations.find((d) => d.slug === slug);
  if (!dest) return {};
  return {
    title: `${dest.name} Tours & Activities – City Tours UAE`,
    description: dest.shortDescription,
  };
}

export default async function DestinationPage({ params }) {
  const { slug } = await params;
  const dest = allDestinations.find((d) => d.slug === slug);
  if (!dest) notFound();

  const destTours = allTours.filter((t) => t.city === dest.name);
  const otherDestinations = allDestinations.filter((d) => d.slug !== slug);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* ── Hero ── */}
      <div
        className={`bg-gradient-to-br ${dest.gradient} relative overflow-hidden`}
      >
        {/* Decorative rings */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full border-2 border-white" />
          <div className="absolute right-8 -top-4 w-48 h-48 rounded-full border-2 border-white" />
          <div className="absolute left-1/3 bottom-0 w-32 h-32 rounded-full border border-white" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-white/60 text-xs mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/destinations" className="hover:text-white transition-colors">
              Destinations
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white">{dest.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-white/70" />
                <span className="text-white/70 text-sm">{dest.country}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">
                {dest.name}
              </h1>
              <p className="text-white/80 text-lg italic mb-5">{dest.tagline}</p>

              {/* Quick stats */}
              <div className="flex flex-wrap gap-3">
                <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2.5">
                  <p className="text-white font-bold">{dest.stats.tours}</p>
                  <p className="text-white/70 text-xs">available</p>
                </div>
                <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2.5">
                  <p className="text-white font-bold">{dest.stats.topPick}</p>
                  <p className="text-white/70 text-xs">top pick</p>
                </div>
                <div className="bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2.5">
                  <p className="text-white font-bold">{dest.stats.bestFor}</p>
                  <p className="text-white/70 text-xs">best for</p>
                </div>
              </div>
            </div>

            {/* Best time pill */}
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl px-5 py-4 max-w-xs">
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-white/70" />
                <span className="text-white/70 text-xs font-semibold uppercase tracking-wide">
                  Best Time to Visit
                </span>
              </div>
              <p className="text-white font-bold">{dest.bestTimeToVisit.months}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main layout ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-3 lg:gap-10">

          {/* ── Left: main content ── */}
          <div className="lg:col-span-2 space-y-10">

            {/* About */}
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">
                About {dest.name}
              </h2>
              <div className="space-y-4">
                {dest.description.map((para, i) => (
                  <p key={i} className="text-slate-600 text-sm leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </section>

            {/* Highlights */}
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">
                Top Attractions
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {dest.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800 mb-1">
                          {h.title}
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {h.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Things to do */}
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">
                Things to Do in {dest.name}
              </h2>
              <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
                <ul className="grid sm:grid-cols-2 gap-2">
                  {dest.thingsToDo.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Tours in this destination */}
            {destTours.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-slate-800">
                    Tours in {dest.name}
                  </h2>
                  <Link
                    href={`/tours?city=${encodeURIComponent(dest.name)}`}
                    className="text-sm text-blue-700 font-medium hover:underline flex items-center gap-1"
                  >
                    View all <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="space-y-4">
                  {destTours.map((tour) => {
                    const TourIcon = tour.CardIcon;
                    return (
                      <Link
                        key={tour.slug}
                        href={`/tours/${tour.slug}`}
                        className="group flex items-start gap-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all p-4"
                      >
                        {/* Icon */}
                        <div
                          className={`bg-gradient-to-br ${tour.gradient} rounded-xl p-3 shrink-0`}
                        >
                          <TourIcon className="w-5 h-5 text-white" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              {tour.badge && (
                                <span
                                  className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mb-1 ${tour.badgeColor}`}
                                >
                                  {tour.badge}
                                </span>
                              )}
                              <h3 className="text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors leading-snug">
                                {tour.title}
                              </h3>
                            </div>
                            <div className="text-right shrink-0">
                              <p className="text-blue-700 font-bold text-sm">
                                AED {tour.price.toLocaleString()}
                              </p>
                              <p className="text-slate-400 text-xs">/ person</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 mt-2">
                            <span className="flex items-center gap-1 text-xs text-slate-500">
                              <Clock className="w-3 h-3" />
                              {tour.durationLabel}
                            </span>
                            <span className="flex items-center gap-1 text-xs text-slate-500">
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                              {tour.rating} ({tour.reviews.toLocaleString()})
                            </span>
                            <span className="flex items-center gap-1 text-xs text-slate-500">
                              <Users className="w-3 h-3" />
                              Max {tour.maxGroupSize}
                            </span>
                          </div>
                        </div>

                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 shrink-0 mt-1 transition-colors" />
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Practical info */}
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">
                Practical Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Best time */}
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-amber-600" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      Best Time to Visit
                    </h3>
                  </div>
                  <p className="text-blue-700 font-semibold text-sm mb-1">
                    {dest.bestTimeToVisit.months}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {dest.bestTimeToVisit.description}
                  </p>
                </div>

                {/* Getting around */}
                <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Car className="w-4 h-4 text-blue-600" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      Getting Around
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {dest.gettingAround}
                  </p>
                </div>
              </div>

              {/* Tips */}
              <div className="mt-4 bg-white rounded-xl border border-slate-100 shadow-sm p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-4 h-4 text-green-600" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Traveller Tips
                  </h3>
                </div>
                <ul className="space-y-2">
                  {dest.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                      <span className="w-4 h-4 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* ── Right: sidebar ── */}
          <div className="mt-10 lg:mt-0 space-y-6">

            {/* CTA card */}
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-2">
                Ready to explore {dest.name}?
              </h3>
              <p className="text-blue-100/80 text-sm leading-relaxed mb-5">
                Browse all {dest.stats.tours} and book online instantly. Free
                cancellation up to 24 hours before.
              </p>
              <Link
                href={`/tours?city=${encodeURIComponent(dest.name)}`}
                className="flex items-center justify-center gap-2 w-full bg-white text-blue-800 font-semibold py-3 rounded-xl hover:bg-blue-50 transition-colors text-sm"
              >
                View {dest.name} Tours <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full mt-2 border border-white/30 text-white font-medium py-3 rounded-xl hover:bg-white/10 transition-colors text-sm"
              >
                Ask Us Anything
              </Link>
            </div>

            {/* Other destinations */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="font-semibold text-slate-800 text-sm mb-4">
                Other Destinations
              </h3>
              <div className="space-y-2">
                {otherDestinations.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/destinations/${d.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`bg-gradient-to-br ${d.cardGradient} w-8 h-8 rounded-lg flex items-center justify-center`}
                      >
                        <d.Icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-800 group-hover:text-blue-700 transition-colors">
                          {d.name}
                        </p>
                        <p className="text-xs text-slate-400">{d.stats.tours}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Top tours for this destination */}
            {destTours.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <h3 className="font-semibold text-slate-800 text-sm mb-4">
                  Top Rated in {dest.name}
                </h3>
                <div className="space-y-3">
                  {[...destTours]
                    .sort((a, b) => b.rating - a.rating)
                    .slice(0, 3)
                    .map((tour) => (
                      <Link
                        key={tour.slug}
                        href={`/tours/${tour.slug}`}
                        className="flex items-center gap-3 group"
                      >
                        <div
                          className={`bg-gradient-to-br ${tour.gradient} w-9 h-9 rounded-lg flex items-center justify-center shrink-0`}
                        >
                          <tour.CardIcon className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-slate-700 group-hover:text-blue-700 transition-colors line-clamp-2 leading-snug">
                            {tour.title}
                          </p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                            <span className="text-xs text-slate-500">
                              {tour.rating}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs font-semibold text-blue-700 shrink-0">
                          AED {tour.price.toLocaleString()}
                        </p>
                      </Link>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
