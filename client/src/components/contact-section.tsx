import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-32 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "650px",
          height: "650px",
          background:
            "radial-gradient(circle, rgba(201,169,110,0.10) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <span className="w-10 h-px" style={{ background: "var(--gold)" }} />
            <span
              className="text-[11px] tracking-[0.32em] uppercase"
              style={{ color: "var(--gold)" }}
            >
              Open to new projects
            </span>
            <span className="w-10 h-px" style={{ background: "var(--gold)" }} />
          </div>

          <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.5rem)] leading-[0.95] tracking-tight text-ink mb-8">
            <span className="block font-medium">Let's build something</span>
            <span className="block font-light italic text-gradient-gold">
              remarkable.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-ink-soft mb-12 max-w-xl mx-auto leading-relaxed">
            I'm always excited to work on new challenges and help bring innovative
            ideas to life. Let's discuss how we can collaborate.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="mailto:brodiesherring@gmail.com"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium text-sm transition-all duration-200"
              style={{
                background: "var(--gold)",
                color: "var(--cream-soft)",
                boxShadow: "0 0 30px rgba(201,169,110,0.25)",
              }}
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 50px rgba(201,169,110,0.35)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail className="w-4 h-4" />
              brodiesherring@gmail.com
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/brodiesherring"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium text-sm text-ink transition-all duration-200"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--line)",
              }}
              whileHover={{
                scale: 1.04,
                borderColor: "var(--gold)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                style={{ color: "#0077B5" }}
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </motion.a>
          </div>

          <p className="text-xs tracking-wider uppercase mt-12 text-ink-muted">
            Phone · 0400 152 193
          </p>
        </motion.div>
      </div>
    </section>
  );
}
