import { Suspense } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ToursClient from "./ToursClient";

export const metadata = {
  title: "All Tours & Activities – City Tours UAE",
  description:
    "Browse and filter 150+ tours, activities, and excursions across Dubai, Abu Dhabi, Sharjah, and the UAE. Desert safaris, cruises, city tours, and more.",
};

export default function ToursPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* ── Page header ── */}
      <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-blue-300 text-xs font-semibold uppercase tracking-widest mb-2">
            Explore Everything
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Tours & Activities
          </h1>
          <p className="text-blue-100/70 text-sm max-w-lg">
            Over 150 hand-picked experiences across the UAE — filter by category,
            destination, duration, and budget to find your perfect adventure.
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="flex-1" />}>
        <ToursClient />
      </Suspense>

      <Footer />
    </div>
  );
}
