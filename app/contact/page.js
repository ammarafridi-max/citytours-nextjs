import { Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Contact Us – City Tours UAE",
  description:
    "Get in touch with City Tours UAE. We're based in Sharjah and ready to help you plan your perfect UAE experience.",
};

const contactCards = [
  {
    Icon: Mail,
    label: "Email Us",
    value: "info@citytours.ae",
    href: "mailto:info@citytours.ae",
    description: "We reply within a few hours",
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-700",
  },
  {
    Icon: Phone,
    label: "Call Us",
    value: "+971 56 996 4924",
    href: "tel:+971569964924",
    description: "Open daily, 8am – 10pm GST",
    bg: "bg-green-50",
    iconBg: "bg-green-100",
    iconColor: "text-green-700",
  },
  {
    Icon: MapPin,
    label: "Visit Us",
    value: "Sarah Tower, Office No. 1\nMaleha St, Muwaileh\nSharjah, UAE",
    href: "https://maps.app.goo.gl/EB5gjEsHJarPrmT8A",
    description: "Open daily, 8am – 10pm GST",
    bg: "bg-indigo-50",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-700",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col">
      <Navbar />

      {/* ── Page Hero ── */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-blue-300 text-sm font-semibold uppercase tracking-widest mb-3">
            We&apos;d Love to Hear From You
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-blue-100/80 text-lg max-w-xl mx-auto">
            Have a question about a tour, need a custom itinerary, or just want
            to say hello? Our team is here to help.
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* ── Contact Cards ── */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
          <div className="grid sm:grid-cols-3 gap-4">
            {contactCards.map(({ Icon, label, value, href, description, bg, iconBg, iconColor }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`${bg} rounded-2xl p-6 border border-white shadow-sm hover:shadow-md transition-all group`}
              >
                <div className={`w-11 h-11 ${iconBg} ${iconColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">
                  {label}
                </p>
                <p className="font-semibold text-slate-800 text-sm whitespace-pre-line leading-relaxed">
                  {value}
                </p>
                <p className="text-xs text-slate-400 mt-2">{description}</p>
              </a>
            ))}
          </div>
        </section>

        {/* ── Form + Map ── */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                Send Us a Message
              </h2>
              <p className="text-slate-500 text-sm mb-7">
                Fill in the form and we&apos;ll get back to you as soon as possible.
              </p>

              <form
                action="mailto:info@citytours.ae"
                method="POST"
                encType="text/plain"
                className="space-y-5"
              >
                {/* Name row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-1.5">
                      First Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="firstName" name="firstName" type="text" required placeholder="John"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-1.5">
                      Last Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      id="lastName" name="lastName" type="text" required placeholder="Doe"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="email" name="email" type="email" required placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="phone" name="phone" type="tel" placeholder="+971 50 000 0000"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Subject <span className="text-red-400">*</span>
                  </label>
                  <select
                    id="subject" name="subject" required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-white"
                  >
                    <option value="" disabled defaultValue="">Select a subject…</option>
                    <option value="booking">Tour Booking Enquiry</option>
                    <option value="custom">Custom / Group Tour</option>
                    <option value="existing">Existing Booking</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    id="message" name="message" required rows={5}
                    placeholder="Tell us how we can help you…"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3.5 px-6 rounded-xl transition-colors shadow-sm shadow-blue-200 text-sm"
                >
                  Send Message <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-xs text-slate-400 text-center">
                  By submitting this form you agree to our{" "}
                  <a href="/privacy-policy" className="underline hover:text-slate-600">
                    Privacy Policy
                  </a>
                  .
                </p>
              </form>
            </div>

            {/* Map + Info */}
            <div className="flex flex-col gap-6">
              {/* Google Maps Embed */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex-1 min-h-[320px]">
                <iframe
                  title="City Tours UAE Location"
                  src="https://maps.google.com/maps?q=25.2947888,55.4396427&z=16&output=embed"
                  width="100%"
                  height="100%"
                  style={{ minHeight: "320px", border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Office info card */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-slate-800">Our Office</h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3 text-slate-600">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-slate-400" />
                    <span>
                      Sarah Tower, Office No. 1, Maleha St,<br />
                      Muwaileh, Sharjah, UAE
                    </span>
                  </li>
                  <li className="flex items-center gap-3 text-slate-600">
                    <Mail className="w-4 h-4 shrink-0 text-slate-400" />
                    <a href="mailto:info@citytours.ae" className="hover:text-blue-700 transition-colors">
                      info@citytours.ae
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-slate-600">
                    <Phone className="w-4 h-4 shrink-0 text-slate-400" />
                    <a href="tel:+971569964924" className="hover:text-blue-700 transition-colors">
                      +971 56 996 4924
                    </a>
                  </li>
                  <li className="flex items-center gap-3 text-slate-600">
                    <Clock className="w-4 h-4 shrink-0 text-slate-400" />
                    <span>Open daily, 8:00 am – 10:00 pm GST</span>
                  </li>
                </ul>
                <a
                  href="https://maps.app.goo.gl/EB5gjEsHJarPrmT8A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-blue-700 hover:text-blue-900 font-medium"
                >
                  Open in Google Maps <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
