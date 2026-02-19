"use client";
import { motion } from "framer-motion";

const credentials = [
  "J.D., Harvard Law School",
  "State Bar Certified — Bankruptcy Law",
  "American Bankruptcy Institute Member",
  "NACBA Member",
  "15+ Years Bankruptcy Experience",
  "5,000+ Cases Filed Successfully",
];

export default function AttorneyBio() {
  return (
    <section id="attorney" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#B87333] font-bold uppercase tracking-widest text-sm">
            Your Legal Team
          </span>
          <h2 className="text-4xl font-bold text-[#064E3B] mt-3" style={{ fontFamily: "Libre Baskerville, serif" }}>
            Meet Your Attorney
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Photo placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#064E3B] to-[#022c22] aspect-[4/5] flex items-center justify-center">
              {/* Attorney silhouette placeholder */}
              <div className="text-center p-8">
                <div className="w-32 h-32 rounded-full bg-white/20 mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-20 h-20 text-white/60" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <p className="text-white/60 text-sm italic">Professional photo coming soon</p>
              </div>
              {/* Copper accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#B87333] to-[#D4956A]" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#B87333] rounded-xl p-5 shadow-xl text-center">
              <div className="text-white text-3xl font-bold" style={{ fontFamily: "Libre Baskerville, serif" }}>15+</div>
              <div className="text-orange-100 text-xs font-semibold">Years Experience</div>
            </div>
          </motion.div>

          {/* Bio content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-[#064E3B] mb-2" style={{ fontFamily: "Libre Baskerville, serif" }}>
              James R. Callahan, Esq.
            </h3>
            <p className="text-[#B87333] font-bold mb-6" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
              Founding Partner, FreshStart Legal
            </p>

            <div className="space-y-4 text-gray-700 mb-8 leading-relaxed" style={{ fontFamily: "Source Sans Pro, sans-serif" }}>
              <p>
                Attorney James Callahan has dedicated his career to one purpose: helping hardworking
                families escape the crushing weight of unmanageable debt. With over 15 years of
                bankruptcy law experience and more than 5,000 successful cases filed, he understands
                both the legal intricacies and the personal emotional journey his clients face.
              </p>
              <p>
                &ldquo;Bankruptcy is not a failure — it is a legal right and a powerful tool that
                Congress designed specifically to give people a second chance. I have seen it transform
                lives, save families, and restore hope. That is why I do this work.&rdquo;
              </p>
              <p className="font-semibold text-[#064E3B]">— James R. Callahan, Esq.</p>
            </div>

            {/* Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {credentials.map((cred) => (
                <div key={cred} className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#064E3B] flex-shrink-0 flex items-center justify-center mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{cred}</span>
                </div>
              ))}
            </div>

            <a
              href="#consultation"
              className="inline-block bg-[#064E3B] hover:bg-[#065f46] text-white font-bold px-8 py-3 rounded-lg transition-colors shadow-lg"
              style={{ fontFamily: "Source Sans Pro, sans-serif" }}
            >
              Schedule a Meeting with James
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
