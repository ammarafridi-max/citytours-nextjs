import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin, Clock, Star, Users, Globe, AlertCircle,
  Check, X, ChevronRight, ArrowLeft,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BookingCard from "./BookingCard";
import { allTours } from "../data";

// ─── Static generation ────────────────────────────────────────────────────────

export async function generateStaticParams() {
  return allTours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tour = allTours.find((t) => t.slug === slug);
  if (!tour) return { title: "Tour Not Found – City Tours UAE" };
  return {
    title: `${tour.title} – City Tours UAE`,
    description: tour.shortDescription,
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRow({ rating, reviews, size = "md" }) {
  const s = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <span className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${s} ${i <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}`}
        />
      ))}
      <span className="ml-1 font-semibold text-slate-800 text-sm">{rating}</span>
      {reviews && <span className="text-slate-400 text-sm">({reviews.toLocaleString()} reviews)</span>}
    </span>
  );
}

function PhotoGrid({ tour }) {
  const { CardIcon } = tour;
  const panels = [
    { gradient: tour.gradient, opacity: "opacity-25" },
    { gradient: tour.gradient.replace("700", "600").replace("800", "700"), opacity: "opacity-20" },
    { gradient: tour.gradient.replace("from", "to").replace("to", "from"), opacity: "opacity-15" },
  ];
  return (
    <div className="grid grid-cols-3 gap-2 h-72 sm:h-80 mb-8 rounded-2xl overflow-hidden">
      {/* Large main panel */}
      <div className={`col-span-2 row-span-1 bg-gradient-to-br ${tour.gradient} relative flex items-center justify-center rounded-2xl overflow-hidden`}>
        <CardIcon className="w-28 h-28 text-white/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full ${tour.badgeColor}`}>
          {tour.badge}
        </span>
      </div>
      {/* Two smaller panels */}
      <div className="col-span-1 flex flex-col gap-2">
        <div className={`flex-1 bg-gradient-to-br ${panels[1].gradient} rounded-2xl flex items-center justify-center overflow-hidden`}>
          <CardIcon className={`w-12 h-12 text-white/20`} />
        </div>
        <div className={`flex-1 bg-gradient-to-tl ${tour.gradient} rounded-2xl flex items-center justify-center overflow-hidden`}>
          <CardIcon className={`w-12 h-12 text-white/10`} />
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function TourDetailPage({ params }) {
  const { slug } = await params;
  const tour = allTours.find((t) => t.slug === slug);

  if (!tour) notFound();

  const relatedTours = allTours
    .filter((t) => t.category === tour.category && t.id !== tour.id)
    .slice(0, 3);

  const { CardIcon, CategoryIcon } = tour;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />

      {/* ── Hero ── */}
      <div className={`bg-gradient-to-br ${tour.gradient} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <CardIcon className="w-96 h-96 text-white/5" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-white/60 text-xs mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/tours" className="hover:text-white transition-colors">Tours</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/90 truncate max-w-[200px]">{tour.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${tour.badgeColor}`}>
              {tour.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 text-white px-3 py-1 rounded-full">
              <CategoryIcon className="w-3 h-3" /> {tour.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 max-w-3xl leading-tight">
            {tour.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
            <StarRow rating={tour.rating} reviews={tour.reviews} />
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" /> {tour.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> {tour.durationLabel}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4" /> Up to {typeof tour.maxGroupSize === "number" ? tour.maxGroupSize : tour.maxGroupSize} guests
            </span>
          </div>
        </div>
      </div>

      {/* ── Main layout ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Left: content ── */}
          <div className="flex-1 min-w-0 space-y-8">

            {/* Back link */}
            <Link
              href="/tours"
              className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to all tours
            </Link>

            {/* Photo grid */}
            <PhotoGrid tour={tour} />

            {/* About */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-4">About This Tour</h2>
              <div className="space-y-3">
                {tour.description.map((para, i) => (
                  <p key={i} className="text-slate-600 leading-relaxed text-sm">
                    {para}
                  </p>
                ))}
              </div>
            </section>

            {/* Highlights */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-5">Tour Highlights</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {tour.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-blue-700" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </section>

            {/* Included / Excluded */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-5">What&apos;s Included</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-bold text-green-700 uppercase tracking-widest mb-3">Included</p>
                  <ul className="space-y-2">
                    {tour.included.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold text-red-600 uppercase tracking-widest mb-3">Not Included</p>
                  <ul className="space-y-2">
                    {tour.excluded.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-slate-500">
                        <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Itinerary */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Itinerary</h2>
              <ol className="relative border-l-2 border-blue-100 space-y-6 pl-6">
                {tour.itinerary.map((step, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[29px] top-0 w-5 h-5 rounded-full bg-blue-700 border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">
                      {i + 1}
                    </span>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-0.5">{step.time}</p>
                    <p className="font-semibold text-slate-800 text-sm mb-1">{step.title}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{step.detail}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Practical info */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-5">Good to Know</h2>
              <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                {[
                  { Icon: MapPin,       label: "Meeting Point", value: tour.meetingPoint },
                  { Icon: Clock,        label: "Duration",      value: tour.durationLabel },
                  { Icon: Globe,        label: "Languages",     value: tour.languages.join(", ") },
                  { Icon: Users,        label: "Group Size",    value: `Max ${tour.maxGroupSize} guests` },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">{label}</p>
                      <p className="text-slate-700 font-medium">{value}</p>
                    </div>
                  </div>
                ))}
              </dl>
              {tour.note && (
                <div className="mt-5 flex items-start gap-3 bg-amber-50 border border-amber-100 rounded-xl p-4">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800 leading-relaxed">{tour.note}</p>
                </div>
              )}
            </section>

            {/* Reviews */}
            <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800">Guest Reviews</h2>
                <div className="flex items-center gap-2">
                  <StarRow rating={tour.rating} size="sm" />
                  <span className="text-xs text-slate-400">{tour.reviews.toLocaleString()} total</span>
                </div>
              </div>
              <div className="space-y-5">
                {tour.tourReviews.map((review, i) => (
                  <div key={i} className="border-b border-slate-100 last:border-0 pb-5 last:pb-0">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                        {review.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-slate-800 text-sm">{review.name}</p>
                          <span>{review.country}</span>
                          <span className="text-slate-300 text-xs">·</span>
                          <span className="text-slate-400 text-xs">{review.date}</span>
                        </div>
                        <StarRow rating={review.rating} size="sm" />
                      </div>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed pl-12">&ldquo;{review.text}&rdquo;</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ── Right: booking card (sticky) ── */}
          <div className="lg:w-80 shrink-0">
            <div className="sticky top-24">
              <BookingCard price={tour.price} title={tour.title} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Related tours ── */}
      {relatedTours.length > 0 && (
        <section className="bg-white border-t border-slate-100 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-blue-700 text-xs font-bold uppercase tracking-widest">More Like This</span>
                <h2 className="text-2xl font-bold text-slate-800 mt-1">Related Tours</h2>
              </div>
              <Link
                href={`/tours?category=${encodeURIComponent(tour.category)}`}
                className="text-sm text-blue-700 hover:text-blue-900 font-semibold hidden sm:block"
              >
                See all {tour.category} →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedTours.map((t) => {
                const { CardIcon: RelIcon } = t;
                return (
                  <Link
                    key={t.id}
                    href={`/tours/${t.slug}`}
                    className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all group flex flex-col"
                  >
                    <div className={`h-40 bg-gradient-to-br ${t.gradient} relative flex items-center justify-center`}>
                      <RelIcon className="w-16 h-16 text-white/20 group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-0.5 rounded-full ${t.badgeColor}`}>
                        {t.badge}
                      </span>
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <p className="flex items-center gap-1 text-[11px] text-slate-400 mb-1">
                        <MapPin className="w-3 h-3" /> {t.location}
                      </p>
                      <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-2 group-hover:text-blue-700 transition-colors flex-1">
                        {t.title}
                      </h3>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <p className="text-base font-bold text-blue-700">
                          AED {t.price.toLocaleString()}
                          <span className="text-xs text-slate-400 font-normal ml-1">/ person</span>
                        </p>
                        <StarRow rating={t.rating} size="sm" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Mobile booking bar ── */}
      <div className="lg:hidden sticky bottom-0 z-40 bg-white border-t border-slate-200 shadow-lg px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-xs text-slate-400">From</p>
          <p className="text-lg font-bold text-blue-700">
            AED {tour.price.toLocaleString()}
            <span className="text-xs text-slate-400 font-normal ml-1">/ person</span>
          </p>
        </div>
        <Link
          href={`/contact?tour=${encodeURIComponent(tour.title)}`}
          className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
        >
          Book Now
        </Link>
      </div>

      <Footer />
    </div>
  );
}
