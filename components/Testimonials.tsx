"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Maria T.",
    location: "Phoenix, AZ",
    chapter: "Chapter 7",
    text: "I was getting 15 calls a day from debt collectors. I couldn't sleep. Within 24 hours of filing, every call stopped. James walked me through everything. I wish I had called sooner.",
    stars: 5,
    debt: "$67,000 discharged",
  },
  {
    name: "Robert & Linda K.",
    location: "Dallas, TX",
    chapter: "Chapter 13",
    text: "We were about to lose our home of 22 years. FreshStart helped us file Chapter 13, stopped the foreclosure, and now we have a plan we can actually afford. The team was compassionate and professional.",
    stars: 5,
    debt: "Home saved from foreclosure",
  },
  {
    name: "Derek M.",
    location: "Atlanta, GA",
    chapter: "Chapter 7",
    text: "Medical bills after my surgery were over $120,000. My insurance barely covered anything. Chapter 7 wiped out every penny of it. I can finally start over. Best decision I ever made.",
    stars: 5,
    debt: "$124,000 discharged",
  },
  {
    name: "Sandra W.",
    location: "Las Vegas, NV",
    chapter: "Chapter 13",
    text: "I was skeptical about bankruptcy — I thought it meant I had failed. James showed me it's a legal right, not a character flaw. Three years later, my credit score is 680 and climbing.",
    stars: 5,
    debt: "$89,000 restructured",
  },
  {
    name: "Carlos R.",
    location: "Miami, FL",
    chapter: "Chapter 7",
    text: "The free consultation changed my life. In one hour, I understood my options completely. The team filed my case quickly and professionally. Everything they promised, they delivered.",
    stars: 5,
    debt: "$43,000 discharged",
  },
  {
    name: "Jennifer & Paul A.",
    location: "Chicago, IL",
    chapter: "Chapter 13",
    text: "Our business failed and we had personal guarantees on everything. FreshStart helped us keep our house and car while organizing a plan to pay back what we could. Life-saving.",
    stars: 5,
    debt: "$210,000 restructured",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#B87333] font-bold uppercase tracking-widest text-sm">
            Real Stories
          </span>
          <h2 className="text-4xl font-bold text-[#064E3B] mt-3 mb-4" style={{ fontFamily: "Libre Baskerville, serif" }}>
            Lives Changed
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            These are real clients (names abbreviated for privacy) who took the first step and found
            their fresh start.
          </p>
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#064E3B]" style={{ fontFamily: "Libre Baskerville, serif" }}>5,000+</div>
              <div className="text-sm text-gray-500">Cases Filed</div>
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div className="text-center">
              <div className="text-3xl font-bold text-[#064E3B]" style={{ fontFamily: "Libre Baskerville, serif" }}>4.9★</div>
              <div className="text-sm text-gray-500">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div className="text-center">
              <div className="text-3xl font-bold text-[#064E3B]" style={{ fontFamily: "Libre Baskerville, serif" }}>98%</div>
              <div className="text-sm text-gray-500">Client Satisfaction</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <Stars count={t.stars} />
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  t.chapter === "Chapter 7"
                    ? "bg-green-100 text-[#064E3B]"
                    : "bg-orange-50 text-[#B87333]"
                }`}>
                  {t.chapter}
                </span>
              </div>

              <blockquote className="text-gray-700 text-sm leading-relaxed flex-1 mb-4" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
                &ldquo;{t.text}&rdquo;
              </blockquote>

              <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                <div>
                  <p className="font-bold text-[#064E3B] text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-[#B87333]">{t.debt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
