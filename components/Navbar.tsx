"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#bankruptcy-types", label: "Chapter 7 vs 13" },
    { href: "#calculator", label: "Debt Calculator" },
    { href: "#process", label: "Our Process" },
    { href: "#attorney", label: "Attorney" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#064E3B] shadow-xl py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#B87333] flex items-center justify-center">
            <span className="text-white font-bold text-sm" style={{ fontFamily: "Libre Baskerville, serif" }}>F</span>
          </div>
          <div>
            <span className="text-white font-bold text-lg tracking-tight" style={{ fontFamily: "Libre Baskerville, serif" }}>
              FreshStart<span className="text-[#B87333]">Legal</span>
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-green-100 hover:text-[#B87333] text-sm font-semibold transition-colors"
              style={{ fontFamily: "Source Sans Pro, sans-serif" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#consultation"
            className="bg-[#B87333] hover:bg-[#D4956A] text-white px-5 py-2 rounded font-bold text-sm transition-colors shadow-lg"
            style={{ fontFamily: "Source Sans Pro, sans-serif" }}
          >
            Free Consultation
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#064E3B] border-t border-green-800 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-green-100 hover:text-[#B87333] font-semibold py-1"
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#consultation"
                className="bg-[#B87333] text-white px-5 py-2 rounded font-bold text-center mt-2"
                onClick={() => setMenuOpen(false)}
              >
                Free Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
