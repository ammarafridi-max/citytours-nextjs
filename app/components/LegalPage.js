import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LegalPage({ title, subtitle, lastUpdated, children }) {
  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-blue-300 text-sm font-semibold uppercase tracking-widest mb-3">
            Legal
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">{title}</h1>
          {subtitle && <p className="text-blue-100/70 text-base max-w-xl mx-auto">{subtitle}</p>}
          {lastUpdated && (
            <p className="text-blue-300/60 text-xs mt-4">Last updated: {lastUpdated}</p>
          )}
        </div>
      </section>

      {/* Content */}
      <main className="flex-1 py-14 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-10">
            <Link href="/" className="hover:text-blue-700 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-600">{title}</span>
          </nav>

          {/* Legal content */}
          <div className="prose prose-slate max-w-none text-sm leading-relaxed [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-slate-800 [&_h2]:mt-10 [&_h2]:mb-3 [&_h3]:font-semibold [&_h3]:text-slate-800 [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:text-slate-600 [&_p]:mb-4 [&_ul]:text-slate-600 [&_ul]:space-y-1.5 [&_ul]:mb-4 [&_ul]:pl-5 [&_ul]:list-disc [&_li]:leading-relaxed [&_a]:text-blue-700 [&_a]:underline [&_a]:hover:text-blue-900">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
