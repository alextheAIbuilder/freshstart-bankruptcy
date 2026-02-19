"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const debtCategories = [
  { key: "creditCards", label: "Credit Cards", icon: "💳" },
  { key: "medicalBills", label: "Medical Bills", icon: "🏥" },
  { key: "personalLoans", label: "Personal Loans", icon: "📋" },
  { key: "paydayLoans", label: "Payday Loans", icon: "⚠️" },
  { key: "repossession", label: "Repossession Deficiency", icon: "🚗" },
  { key: "other", label: "Other Unsecured Debt", icon: "📂" },
];

const incomeRanges = [
  { value: "under30k", label: "Under $30,000" },
  { value: "30-50k", label: "$30,000 – $50,000" },
  { value: "50-75k", label: "$50,000 – $75,000" },
  { value: "75-100k", label: "$75,000 – $100,000" },
  { value: "over100k", label: "Over $100,000" },
];

type DebtKey = "creditCards" | "medicalBills" | "personalLoans" | "paydayLoans" | "repossession" | "other";

export default function DebtCalculator() {
  const [debts, setDebts] = useState<Record<DebtKey, string>>({
    creditCards: "",
    medicalBills: "",
    personalLoans: "",
    paydayLoans: "",
    repossession: "",
    other: "",
  });
  const [income, setIncome] = useState("");
  const [hasAssets, setHasAssets] = useState<string>("no");
  const [result, setResult] = useState<null | { totalDebt: number; recommendation: string; savings: number; type: string }>(null);

  const handleChange = useCallback((key: DebtKey, value: string) => {
    setDebts((prev) => ({ ...prev, [key]: value }));
  }, []);

  const calculate = () => {
    const total = Object.values(debts).reduce((sum, v) => sum + (parseFloat(v) || 0), 0);
    let recommendation = "";
    let type = "";
    let savings = 0;

    if (total < 5000) {
      recommendation = "Your debt level may be manageable with debt consolidation or negotiation. However, bankruptcy can still be a viable option — consult with our attorneys.";
      type = "consultation";
      savings = total * 0.4;
    } else if (income === "under30k" || income === "30-50k") {
      recommendation = "Based on your income and debt level, **Chapter 7 Bankruptcy** may be your best path. You could eliminate most or all of this debt within 3–6 months.";
      type = "ch7";
      savings = total * 0.85;
    } else if (hasAssets === "yes" || income === "50-75k" || income === "75-100k") {
      recommendation = "You may qualify for **Chapter 13 Bankruptcy**, allowing you to keep your assets while reorganizing your debt into a manageable 3-5 year plan.";
      type = "ch13";
      savings = total * 0.6;
    } else {
      recommendation = "You may qualify for **Chapter 7 Bankruptcy** to eliminate this debt. A free consultation will confirm eligibility based on the means test.";
      type = "ch7";
      savings = total * 0.8;
    }

    setResult({ totalDebt: total, recommendation, savings, type });
  };

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

  return (
    <section id="calculator" className="py-20 bg-[#022c22]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#B87333] font-bold uppercase tracking-widest text-sm">
            Interactive Tool
          </span>
          <h2 className="text-4xl font-bold text-white mt-3 mb-4" style={{ fontFamily: "Libre Baskerville, serif" }}>
            Debt Relief Calculator
          </h2>
          <p className="text-green-200 text-lg max-w-2xl mx-auto">
            See how much debt you could eliminate. Takes 60 seconds. 100% confidential.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="bg-[#064E3B] px-8 py-5">
            <h3 className="text-white font-bold text-lg" style={{ fontFamily: "Libre Baskerville, serif" }}>
              Enter Your Debt Information
            </h3>
            <p className="text-green-200 text-sm">All information is kept strictly confidential</p>
          </div>

          <div className="p-8">
            {/* Debt inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {debtCategories.map((cat) => (
                <div key={cat.key}>
                  <label className="block text-sm font-bold text-gray-700 mb-1" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
                    {cat.icon} {cat.label}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                    <input
                      type="number"
                      placeholder="0"
                      value={debts[cat.key as DebtKey]}
                      onChange={(e) => handleChange(cat.key as DebtKey, e.target.value)}
                      className="w-full pl-7 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#064E3B] text-gray-800"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Income & assets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Annual Household Income</label>
                <select
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#064E3B] text-gray-800"
                >
                  <option value="">Select range…</option>
                  {incomeRanges.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Do you own a home or significant assets?</label>
                <div className="flex gap-3 pt-1">
                  {["yes", "no"].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setHasAssets(opt)}
                      className={`flex-1 py-2.5 rounded-lg border-2 font-bold text-sm transition-colors ${
                        hasAssets === opt
                          ? "border-[#064E3B] bg-[#064E3B] text-white"
                          : "border-gray-200 text-gray-600 hover:border-[#064E3B]"
                      }`}
                    >
                      {opt === "yes" ? "Yes" : "No"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={calculate}
              className="w-full bg-[#B87333] hover:bg-[#D4956A] text-white font-bold text-lg py-4 rounded-lg transition-colors shadow-lg"
              style={{ fontFamily: "Source Sans Pro, sans-serif" }}
            >
              Calculate My Relief Options →
            </button>

            {/* Result */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 overflow-hidden"
                >
                  <div className="bg-green-50 border-2 border-[#064E3B] rounded-xl p-6">
                    <div className="flex flex-col sm:flex-row gap-6 mb-4">
                      <div className="text-center bg-white rounded-lg p-4 flex-1 shadow-sm">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Total Debt</p>
                        <p className="text-3xl font-bold text-gray-800" style={{ fontFamily: "Libre Baskerville, serif" }}>
                          {formatCurrency(result.totalDebt)}
                        </p>
                      </div>
                      <div className="text-center bg-[#064E3B] rounded-lg p-4 flex-1 shadow-sm">
                        <p className="text-xs font-bold text-green-300 uppercase tracking-wide mb-1">Potential Relief</p>
                        <p className="text-3xl font-bold text-white" style={{ fontFamily: "Libre Baskerville, serif" }}>
                          {formatCurrency(result.savings)}
                        </p>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 border border-green-200">
                      <p className="text-gray-800 font-semibold" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
                        {result.recommendation.replace(/\*\*(.*?)\*\*/g, "$1")}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-col sm:flex-row gap-3">
                      <a
                        href="#consultation"
                        className="flex-1 bg-[#B87333] text-white text-center font-bold py-3 rounded-lg hover:bg-[#D4956A] transition-colors"
                      >
                        Get Your Free Consultation
                      </a>
                      <a
                        href="tel:+18005551234"
                        className="flex-1 border-2 border-[#064E3B] text-[#064E3B] text-center font-bold py-3 rounded-lg hover:bg-green-50 transition-colors"
                      >
                        Call Now: (800) 555-1234
                      </a>
                    </div>
                    <p className="text-xs text-gray-400 mt-3 text-center">
                      * Estimates are for educational purposes. Actual results depend on individual circumstances.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
