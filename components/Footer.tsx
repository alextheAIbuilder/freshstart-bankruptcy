export default function Footer() {
  return (
    <footer className="bg-[#022c22] text-white">
      {/* Top strip */}
      <div className="bg-[#B87333] py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white font-bold">
            ⚡ Stop creditor calls today. Call now for same-day help.
          </p>
          <a
            href="tel:+18005551234"
            className="bg-white text-[#B87333] font-bold px-6 py-2 rounded-lg hover:bg-orange-50 transition-colors"
            style={{ fontFamily: "Source Sans Pro, sans-serif" }}
          >
            (800) 555-1234
          </a>
        </div>
      </div>

      <div className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-[#B87333] flex items-center justify-center">
                  <span className="text-white font-bold text-sm" style={{ fontFamily: "Libre Baskerville, serif" }}>F</span>
                </div>
                <span className="text-white font-bold text-xl" style={{ fontFamily: "Libre Baskerville, serif" }}>
                  FreshStart<span className="text-[#B87333]">Legal</span>
                </span>
              </div>
              <p className="text-green-300 text-sm leading-relaxed mb-4">
                Dedicated bankruptcy law firm serving clients across the United States. We believe
                in second chances and have helped 5,000+ families find financial freedom.
              </p>
              <div className="flex gap-4">
                {["facebook", "linkedin", "twitter"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#B87333] flex items-center justify-center transition-colors"
                    aria-label={s}
                  >
                    <span className="text-white text-xs capitalize">{s[0].toUpperCase()}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Practice Areas */}
            <div>
              <h4 className="text-white font-bold mb-4" style={{ fontFamily: "Libre Baskerville, serif" }}>
                Practice Areas
              </h4>
              <ul className="space-y-2 text-green-300 text-sm">
                {[
                  "Chapter 7 Bankruptcy",
                  "Chapter 13 Bankruptcy",
                  "Debt Settlement",
                  "Foreclosure Defense",
                  "Wage Garnishment Relief",
                  "Creditor Harassment",
                ].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-[#B87333] transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-4" style={{ fontFamily: "Libre Baskerville, serif" }}>
                Contact
              </h4>
              <div className="space-y-3 text-green-300 text-sm">
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#B87333] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  <a href="tel:+18005551234" className="hover:text-[#B87333] transition-colors font-semibold">
                    (800) 555-1234
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#B87333] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <a href="mailto:info@freshstartlegal.com" className="hover:text-[#B87333] transition-colors">
                    info@freshstartlegal.com
                  </a>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#B87333] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span>Mon–Sat: 8am – 7pm</span>
                </div>
                <div className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-[#B87333] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span>123 Legal Plaza, Suite 400<br />Phoenix, AZ 85001</span>
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="border-t border-white/10 pt-8">
            <p className="text-green-400 text-xs leading-relaxed mb-4">
              <strong>Legal Disclaimer:</strong> The information on this website is for general informational purposes only and does not constitute legal advice. No attorney-client relationship is formed by contacting us or viewing this site. Results described are from past cases and do not guarantee similar outcomes. Bankruptcy laws vary by state. We are a debt relief agency. We help people file for bankruptcy relief under the Bankruptcy Code.
            </p>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-green-400 text-xs">
              <p>© {new Date().getFullYear()} FreshStart Legal. All rights reserved.</p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-[#B87333] transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-[#B87333] transition-colors">Terms of Use</a>
                <a href="#" className="hover:text-[#B87333] transition-colors">Attorney Advertising</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
