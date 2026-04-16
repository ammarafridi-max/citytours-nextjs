"use client";

import { useState } from "react";
import Link from "next/link";
import { Minus, Plus, ArrowRight, Phone, Mail, ShieldCheck, RefreshCw } from "lucide-react";

export default function BookingCard({ price, title }) {
  const [adults, setAdults]   = useState(2);
  const [children, setChildren] = useState(0);

  const total = price * adults;

  const increment = (setter, val) => () => setter(Math.min(val + 1, 20));
  const decrement = (setter, val, min = 0) => () => setter(Math.max(val - 1, min));

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
      {/* Price header */}
      <div className="bg-gradient-to-br from-blue-700 to-blue-900 px-5 py-4">
        <p className="text-blue-200 text-xs font-medium mb-0.5">Starting from</p>
        <p className="text-white text-3xl font-bold leading-tight">
          AED {price.toLocaleString()}
          <span className="text-sm font-normal text-blue-200 ml-1">/ person</span>
        </p>
      </div>

      <div className="p-5 space-y-4">
        {/* Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
            Select Date
          </label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            defaultValue=""
            className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        {/* Guests */}
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2">
            Guests
          </label>
          <div className="space-y-2">
            {/* Adults */}
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <div>
                <p className="text-sm font-medium text-slate-700">Adults</p>
                <p className="text-xs text-slate-400">Age 13+</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={decrement(setAdults, adults, 1)}
                  disabled={adults <= 1}
                  className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:border-blue-400 hover:text-blue-600 transition disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-sm font-semibold text-slate-800 w-4 text-center">{adults}</span>
                <button
                  onClick={increment(setAdults, adults)}
                  className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:border-blue-400 hover:text-blue-600 transition"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Children */}
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-slate-700">Children</p>
                <p className="text-xs text-slate-400">Age 3–12</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={decrement(setChildren, children)}
                  disabled={children <= 0}
                  className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:border-blue-400 hover:text-blue-600 transition disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-sm font-semibold text-slate-800 w-4 text-center">{children}</span>
                <button
                  onClick={increment(setChildren, children)}
                  className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:border-blue-400 hover:text-blue-600 transition"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className="bg-blue-50 rounded-xl px-4 py-3 flex items-center justify-between">
          <p className="text-sm text-slate-600 font-medium">Total ({adults} adult{adults !== 1 ? "s" : ""})</p>
          <p className="font-bold text-blue-700 text-lg">AED {total.toLocaleString()}</p>
        </div>

        {/* Book button */}
        <Link
          href={`/contact?tour=${encodeURIComponent(title)}`}
          className="flex items-center justify-center gap-2 w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3.5 rounded-xl transition-colors text-sm"
        >
          Book This Tour <ArrowRight className="w-4 h-4" />
        </Link>

        {/* Enquire */}
        <div className="grid grid-cols-2 gap-2">
          <a
            href="tel:+971569964924"
            className="flex items-center justify-center gap-1.5 border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-600 hover:text-blue-700 text-xs font-medium py-2.5 rounded-xl transition-all"
          >
            <Phone className="w-3.5 h-3.5" /> Call Us
          </a>
          <a
            href="mailto:info@citytours.ae"
            className="flex items-center justify-center gap-1.5 border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-600 hover:text-blue-700 text-xs font-medium py-2.5 rounded-xl transition-all"
          >
            <Mail className="w-3.5 h-3.5" /> Email Us
          </a>
        </div>

        {/* Trust badges */}
        <div className="border-t border-slate-100 pt-3 space-y-2">
          <p className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-green-500 shrink-0" />
            Secure booking — no payment until confirmed
          </p>
          <p className="flex items-center gap-2 text-xs text-slate-500">
            <RefreshCw className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            Free cancellation up to 24 hours before
          </p>
        </div>
      </div>
    </div>
  );
}
