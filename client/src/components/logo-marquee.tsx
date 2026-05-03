import { motion } from "framer-motion";

const clients = [
  "Hybrid Revenues",
  "Wizard Pharmacy",
  "PropertyPath",
  "Whitfield & Co.",
  "Elevate Agency",
  "Vapi",
  "HubSpot",
  "OpenAI",
];

export default function LogoMarquee() {
  return (
    <section
      aria-label="Trusted by"
      className="relative px-6 sm:px-10 lg:px-16 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="w-8 h-px" style={{ background: "var(--gold)" }} />
          <span
            className="text-[11px] tracking-[0.32em] uppercase"
            style={{ color: "var(--gold)" }}
          >
            Selected clients & stack
          </span>
          <span className="w-8 h-px" style={{ background: "var(--gold)" }} />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-6 gap-x-8 items-center"
        >
          {clients.map((c) => (
            <div
              key={c}
              className="text-center font-display italic text-base sm:text-lg text-ink-muted hover:text-gold transition-colors"
            >
              {c}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
