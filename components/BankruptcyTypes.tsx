"use client";
import { motion } from "framer-motion";

const features = [
  { label: "Who Qualifies", ch7: "Individuals with limited income", ch13: "Individuals with regular income" },
  { label: "Duration", ch7: "3–6 months", ch13: "3–5 years" },
  { label: "Debt Discharged", ch7: "Most unsecured debt eliminated", ch13: "Restructured repayment plan" },
  { label: "Home Retention", ch7: "May need to surrender non-exempt assets", ch13: "Keep your home & catch up on mortgage" },
  { label: "Car Retention", ch7: "Depends on equity & exemptions", ch13: "Usually keep vehicle with modified payments" },
  { label: "Means Test Required", ch7: "Yes — income must be below state median", ch13: "No means test required" },
  { label: "Credit Impact", ch7: "Stays on credit 10 years", ch13: "Stays on credit 7 years" },
  { label: "Best For", ch7: "Overwhelming unsecured debt, low income", ch13: "Saving home, catching up on secured debt" },
];

export default function BankruptcyTypes() {
  return (
    <section id="bankruptcy-types" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#B87333] font-bold uppercase tracking-widest text-sm" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
            Know Your Options
          </span>
          <h2 className="text-4xl font-bold text-[#064E3B] mt-3 mb-4" style={{ fontFamily: "Libre Baskerville, serif" }}>
            Chapter 7 vs. Chapter 13
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
            Both chapters offer powerful relief, but they work differently. Our attorneys will help you
            choose the right path for your situation.
          </p>
        </motion.div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-4">
          {["Chapter 7", "Chapter 13"].map((ch, ci) => (
            <motion.div
              key={ch}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className={`rounded-2xl overflow-hidden border-2 ${ci === 0 ? "border-[#064E3B]" : "border-[#B87333]"}`}
            >
              <div className={`px-6 py-4 ${ci === 0 ? "bg-[#064E3B]" : "bg-[#B87333]"}`}>
                <h3 className="text-white text-xl font-bold" style={{ fontFamily: "Libre Baskerville, serif" }}>{ch}</h3>
                <p className="text-white/80 text-sm">{ci === 0 ? "Fresh Start" : "Reorganization"}</p>
              </div>
              {features.map((f) => (
                <div key={f.label} className="px-6 py-3 border-b border-gray-100 last:border-0">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">{f.label}</p>
                  <p className="text-gray-800 text-sm">{ci === 0 ? f.ch7 : f.ch13}</p>
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Desktop table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hidden md:block rounded-2xl overflow-hidden shadow-2xl border border-gray-100"
        >
          <table className="w-full">
            <thead>
              <tr>
                <th className="bg-gray-50 px-6 py-5 text-left text-sm font-bold text-gray-500 uppercase tracking-wider w-1/3">
                  Feature
                </th>
                <th className="bg-[#064E3B] px-6 py-5 text-center">
                  <div className="text-white text-xl font-bold" style={{ fontFamily: "Libre Baskerville, serif" }}>Chapter 7</div>
                  <div className="text-green-300 text-sm font-medium">Fresh Start</div>
                </th>
                <th className="bg-[#B87333] px-6 py-5 text-center">
                  <div className="text-white text-xl font-bold" style={{ fontFamily: "Libre Baskerville, serif" }}>Chapter 13</div>
                  <div className="text-orange-100 text-sm font-medium">Reorganization</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((f, i) => (
                <tr
                  key={f.label}
                  className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"} hover:bg-green-50 transition-colors`}
                >
                  <td className="px-6 py-4 font-bold text-gray-700 text-sm" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
                    {f.label}
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700 text-sm border-l border-gray-100">
                    {f.ch7}
                  </td>
                  <td className="px-6 py-4 text-center text-gray-700 text-sm border-l border-gray-100">
                    {f.ch13}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-gray-600 mb-4" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
            Not sure which chapter is right for you?
          </p>
          <a
            href="#consultation"
            className="inline-block bg-[#064E3B] hover:bg-[#065f46] text-white font-bold px-8 py-3 rounded-lg transition-colors"
            style={{ fontFamily: "Source Sans Pro, sans-serif" }}
          >
            Get a Free Case Evaluation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
