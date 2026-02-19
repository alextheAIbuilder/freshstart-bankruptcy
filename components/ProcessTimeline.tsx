"use client";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Free Consultation",
    desc: "Schedule a confidential consultation with our attorney. We review your finances, answer every question, and explain all your options — no obligation, no pressure.",
    icon: "🤝",
    duration: "Day 1",
  },
  {
    num: "02",
    title: "Document Gathering",
    desc: "We guide you through collecting the required financial documents — pay stubs, tax returns, creditor statements. Our team makes this process simple and clear.",
    icon: "📄",
    duration: "Week 1",
  },
  {
    num: "03",
    title: "Petition Filed",
    desc: "Your attorney prepares and files your bankruptcy petition with the court. The moment we file, the **automatic stay** goes into effect — creditor calls and collection actions must stop immediately.",
    icon: "⚖️",
    duration: "Week 2–3",
  },
  {
    num: "04",
    title: "Meeting of Creditors",
    desc: "A brief 341 hearing (usually 5–10 minutes) where you answer simple questions under oath. We prepare you thoroughly so there are no surprises.",
    icon: "🏛️",
    duration: "Month 1–2",
  },
  {
    num: "05",
    title: "Discharge & Fresh Start",
    desc: "Your debts are discharged. You're legally free from the financial burden and ready to rebuild your credit and your life on your terms.",
    icon: "✨",
    duration: "Month 3–6",
  },
];

export default function ProcessTimeline() {
  return (
    <section id="process" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#B87333] font-bold uppercase tracking-widest text-sm">
            Clear & Simple
          </span>
          <h2 className="text-4xl font-bold text-[#064E3B] mt-3 mb-4" style={{ fontFamily: "Libre Baskerville, serif" }}>
            The Bankruptcy Process
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We walk with you through every step. No confusing legal jargon — just clear guidance
            from people who care.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#064E3B] via-[#B87333] to-[#064E3B] transform -translate-x-1/2 hidden sm:block" />

          <div className="space-y-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-0 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:text-left"
                  }`}
                >
                  <div
                    className={`inline-block bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow ${
                      i % 2 === 0 ? "sm:ml-auto" : ""
                    }`}
                  >
                    <div className={`flex items-center gap-3 mb-2 ${i % 2 !== 0 ? "" : "sm:flex-row-reverse"}`}>
                      <span className="text-2xl">{step.icon}</span>
                      <span className="text-xs font-bold text-[#B87333] bg-orange-50 px-2 py-0.5 rounded">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#064E3B] mb-2" style={{ fontFamily: "Libre Baskerville, serif" }}>
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{step.desc.replace(/\*\*(.*?)\*\*/g, "$1")}</p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden sm:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#064E3B] border-4 border-white shadow-lg flex items-center justify-center z-10">
                    <span className="text-white font-bold text-sm" style={{ fontFamily: "Libre Baskerville, serif" }}>
                      {step.num}
                    </span>
                  </div>
                </div>

                {/* Spacer for other side */}
                <div className="hidden sm:block flex-1" />

                {/* Mobile step number */}
                <div className="sm:hidden flex items-start gap-4 w-full">
                  <div className="w-10 h-10 rounded-full bg-[#064E3B] flex-shrink-0 flex items-center justify-center">
                    <span className="text-white font-bold text-xs">{step.num}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <a
            href="#consultation"
            className="inline-block bg-[#064E3B] hover:bg-[#065f46] text-white font-bold px-10 py-4 rounded-lg transition-colors text-lg shadow-xl"
            style={{ fontFamily: "Source Sans Pro, sans-serif" }}
          >
            Start Step 1 Today — Free
          </a>
        </motion.div>
      </div>
    </section>
  );
}
