import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Glow blob */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(147,51,234,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border border-violet-400/25 text-violet-400 bg-violet-400/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            Open to new projects
          </span>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight">
            Let's build something{" "}
            <span className="text-gradient-violet">remarkable.</span>
          </h2>

          <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            I'm always excited to work on new challenges and help bring innovative ideas to
            life. Let's discuss how we can collaborate.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="mailto:brodie@sherring.com"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-sm text-black transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #00f5ff, #3b82f6)",
                boxShadow: "0 0 30px rgba(0,245,255,0.3), 0 0 60px rgba(0,245,255,0.1)",
              }}
              whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(0,245,255,0.4), 0 0 80px rgba(0,245,255,0.15)" }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail className="w-5 h-5" />
              Get In Touch
            </motion.a>

            <motion.a
              href="https://linkedin.com/in/brodiesherring"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-sm text-white/80 transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
              whileHover={{
                scale: 1.04,
                background: "rgba(255,255,255,0.08)",
                borderColor: "rgba(255,255,255,0.2)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              <svg className="w-5 h-5 text-[#0077B5]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
