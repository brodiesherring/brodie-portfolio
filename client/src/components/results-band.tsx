import { motion } from "framer-motion";

const stats = [
  { value: "12+", label: "AI systems shipped" },
  { value: "3×", label: "Avg. booking lift" },
  { value: "70%", label: "Less manual work" },
  { value: "5+", label: "Years building systems" },
];

export default function ResultsBand() {
  return (
    <section
      aria-label="Results at a glance"
      className="relative px-6 sm:px-10 lg:px-16 py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className="rounded-2xl px-6 sm:px-10 py-10 sm:py-12 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--line-soft)",
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="text-center md:text-left"
            >
              <div className="font-display text-4xl sm:text-5xl font-semibold text-gold leading-none mb-3">
                {s.value}
              </div>
              <div className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-ink-muted leading-snug">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
