"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Will I lose everything if I file for bankruptcy?",
    a: "This is the most common misconception. The vast majority of our clients keep all of their belongings. Federal and state exemptions protect your home equity, car, retirement accounts, household furnishings, clothing, and tools of your trade. Chapter 13 allows you to keep all assets while reorganizing your debt. In Chapter 7, we carefully plan your filing to maximize the assets you protect.",
  },
  {
    q: "Will bankruptcy ruin my credit forever?",
    a: "Bankruptcy does appear on your credit report — 7 years for Chapter 13, 10 years for Chapter 7. However, many clients see their credit score begin to improve within 12–18 months of filing. Starting with a clean slate and no delinquent accounts allows you to rebuild faster than many expect. Many of our clients achieve scores of 680+ within 2–3 years.",
  },
  {
    q: "Can I keep my car if I file for bankruptcy?",
    a: "Yes, in most cases. If you are current on your car payments and the equity is within exemption limits, you can typically keep your vehicle in Chapter 7 by reaffirming the debt. In Chapter 13, you may even be able to reduce what you owe on your car to its current market value, potentially saving thousands.",
  },
  {
    q: "Will my employer find out I filed for bankruptcy?",
    a: "Bankruptcy filings are public court records, but employers rarely search court records. The only time an employer is directly notified is if wages are being garnished (which bankruptcy stops), or if you file Chapter 13 and choose wage deduction for your plan payments. Federal law prohibits public employers from firing you solely because of a bankruptcy filing.",
  },
  {
    q: "What debts CANNOT be discharged in bankruptcy?",
    a: "Some debts survive bankruptcy: recent tax debts (generally under 3 years), student loans (in most circumstances), child support and alimony, debts from fraud, and fines or penalties owed to the government. However, bankruptcy can still help by eliminating all other debt, making these remaining obligations much more manageable.",
  },
  {
    q: "How much does bankruptcy cost?",
    a: "Our attorney fees are among the most competitive in the area, and we offer flexible payment plans. Court filing fees are set by federal law ($338 for Chapter 7, $313 for Chapter 13). During your free consultation, we provide a complete, transparent fee breakdown with no hidden charges. For many clients, the relief far outweighs the cost.",
  },
  {
    q: "Can I file bankruptcy if I'm married but my spouse isn't?",
    a: "Absolutely. You can file as an individual even if you're married. However, we will analyze whether a joint filing might benefit you both, since debts you both owe will still follow your non-filing spouse. We help you make the most informed decision for your family's specific situation.",
  },
  {
    q: "How long does the bankruptcy process take?",
    a: "Chapter 7 typically takes 3–6 months from filing to discharge. Chapter 13 takes 3–5 years (the length of your repayment plan) but you receive all the protections of the automatic stay immediately upon filing. Either way, relief from creditor harassment begins the day we file your case.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#B87333] font-bold uppercase tracking-widest text-sm">
            Know the Truth
          </span>
          <h2 className="text-4xl font-bold text-[#064E3B] mt-3 mb-4" style={{ fontFamily: "Libre Baskerville, serif" }}>
            Bankruptcy Myths — Busted
          </h2>
          <p className="text-gray-600 text-lg">
            Fear and misinformation keep people in debt longer than necessary. Let&apos;s clear the air.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
            >
              <button
                className="w-full text-left px-6 py-5 flex items-start gap-4 hover:bg-green-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <div className={`mt-0.5 w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center transition-colors ${
                  open === i ? "bg-[#064E3B]" : "bg-gray-100"
                }`}>
                  <svg
                    className={`w-3 h-3 transition-transform ${open === i ? "rotate-45 text-white" : "text-gray-500"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-bold text-gray-800 text-left" style={{ fontFamily: "Libre Baskerville, serif" }}>
                  {faq.q}
                </span>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pl-16 text-gray-700 leading-relaxed" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12 p-8 bg-green-50 rounded-2xl border border-green-200"
        >
          <p className="text-lg font-bold text-[#064E3B] mb-2" style={{ fontFamily: "Libre Baskerville, serif" }}>
            Still have questions?
          </p>
          <p className="text-gray-600 mb-4">
            Every situation is unique. Our attorneys will answer your specific questions — free, no obligation.
          </p>
          <a
            href="#consultation"
            className="inline-block bg-[#064E3B] hover:bg-[#065f46] text-white font-bold px-8 py-3 rounded-lg transition-colors"
            style={{ fontFamily: "Source Sans Pro, sans-serif" }}
          >
            Ask Us Anything — Free
          </a>
        </motion.div>
      </div>
    </section>
  );
}
