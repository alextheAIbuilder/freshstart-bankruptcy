"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function ConsultationForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    debtAmount: "",
    situation: "",
    preferredTime: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const debtRanges = [
    "Under $10,000",
    "$10,000 – $25,000",
    "$25,000 – $50,000",
    "$50,000 – $100,000",
    "Over $100,000",
  ];

  const situations = [
    "Overwhelmed by credit card debt",
    "Facing wage garnishment",
    "Medical bill crisis",
    "Foreclosure threat",
    "Business debt / personal guarantees",
    "Payday loan trap",
    "Other / Multiple issues",
  ];

  const times = [
    "Morning (9am–12pm)",
    "Afternoon (12pm–5pm)",
    "Evening (5pm–7pm)",
    "Weekend",
    "ASAP — Any time",
  ];

  if (submitted) {
    return (
      <section id="consultation" className="py-20 bg-[#064E3B]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-[#B87333] rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h3 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: "Libre Baskerville, serif" }}>
              We&apos;ll Be In Touch Shortly
            </h3>
            <p className="text-green-200 text-lg mb-6">
              Thank you for reaching out. A member of our team will call you within 2 business hours
              to schedule your free confidential consultation.
            </p>
            <div className="bg-white/10 rounded-xl p-5 text-left space-y-2">
              <p className="text-white font-semibold">What happens next:</p>
              <p className="text-green-200 text-sm">✓ Our intake specialist will call to confirm your appointment</p>
              <p className="text-green-200 text-sm">✓ You&apos;ll speak directly with Attorney Callahan</p>
              <p className="text-green-200 text-sm">✓ We&apos;ll review your options with no obligation</p>
              <p className="text-green-200 text-sm">✓ 100% confidential — nothing leaves our office</p>
            </div>
            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-green-300 text-sm">Need immediate help?</p>
              <a href="tel:+18005551234" className="text-[#B87333] text-xl font-bold hover:text-[#D4956A] transition-colors">
                (800) 555-1234
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="consultation" className="py-20 bg-[#064E3B]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#B87333] font-bold uppercase tracking-widest text-sm">
                Take Action
              </span>
              <h2 className="text-4xl font-bold text-white mt-3 mb-6" style={{ fontFamily: "Libre Baskerville, serif" }}>
                Free Confidential Consultation
              </h2>
              <p className="text-green-200 mb-8 leading-relaxed">
                Your first step to a fresh start. No judgment, no pressure — just clear answers
                about your options from an experienced attorney.
              </p>

              <div className="space-y-4">
                {[
                  { icon: "🔒", title: "100% Confidential", desc: "Attorney-client privilege protects everything you share" },
                  { icon: "💰", title: "Always Free", desc: "No fees, no obligations for your initial consultation" },
                  { icon: "⚡", title: "Fast Response", desc: "We call back within 2 business hours" },
                  { icon: "🛡️", title: "Immediate Protection", desc: "We can file same-day to stop urgent creditor actions" },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <p className="text-white font-bold" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>{item.title}</p>
                      <p className="text-green-300 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-8 border-t border-white/20">
                <p className="text-green-300 text-sm mb-2">Prefer to call directly?</p>
                <a href="tel:+18005551234" className="text-[#B87333] text-2xl font-bold hover:text-[#D4956A] transition-colors block">
                  (800) 555-1234
                </a>
                <p className="text-green-400 text-xs mt-1">Available Mon–Sat, 8am–7pm</p>
              </div>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="bg-[#022c22] px-8 py-5">
                <h3 className="text-white font-bold text-lg" style={{ fontFamily: "Libre Baskerville, serif" }}>
                  Request Your Free Consultation
                </h3>
                <p className="text-green-300 text-sm">Typically responded to within 2 business hours</p>
              </div>

              <div className="p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="John Smith"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#064E3B] text-gray-800"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(555) 000-0000"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#064E3B] text-gray-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@email.com"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#064E3B] text-gray-800"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Approximate Debt Amount *</label>
                    <select
                      required
                      value={form.debtAmount}
                      onChange={(e) => setForm({ ...form, debtAmount: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#064E3B] text-gray-800"
                    >
                      <option value="">Select range…</option>
                      {debtRanges.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Best Time to Call</label>
                    <select
                      value={form.preferredTime}
                      onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#064E3B] text-gray-800"
                    >
                      <option value="">Select time…</option>
                      {times.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Primary Situation *</label>
                  <select
                    required
                    value={form.situation}
                    onChange={(e) => setForm({ ...form, situation: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#064E3B] text-gray-800"
                  >
                    <option value="">Select your situation…</option>
                    {situations.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Additional Notes</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Any additional details about your situation (optional)…"
                    rows={3}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#064E3B] text-gray-800 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#B87333] hover:bg-[#D4956A] disabled:bg-gray-300 text-white font-bold text-lg py-4 rounded-lg transition-colors shadow-lg flex items-center justify-center gap-2"
                  style={{ fontFamily: "Source Sans Pro, sans-serif" }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    "Request My Free Consultation →"
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  🔒 Your information is protected by attorney-client privilege. We never sell or share your data.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
