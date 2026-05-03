import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Do you build, or just advise?",
    a: "Both — but I prefer to ship. Most engagements start with a short discovery, then I build the first working system end-to-end. I can hand it off to your team or stay on to extend it.",
  },
  {
    q: "Project-based or retainer?",
    a: "Either. Most clients start with a fixed-scope build (2–6 weeks). From there, many move to a monthly retainer for iteration, new automations and ongoing improvements.",
  },
  {
    q: "Do you work async and remote?",
    a: "Yes. I'm based in Australia and work async with teams across Australia, the UK and the US. I'm happy to do a couple of synchronous calls per week — the rest happens over Loom, Slack and Notion.",
  },
  {
    q: "What size companies do you work with?",
    a: "From founder-led startups to mid-market teams up to ~250 people. The common thread is teams that have real revenue, real workflows, and real pressure to do more without hiring.",
  },
  {
    q: "What does it cost?",
    a: "Builds typically range from a few thousand for a focused automation up to a larger fixed scope for a multi-system rollout. I'll give you a clear quote after a 30-minute discovery — no scoping games.",
  },
  {
    q: "How fast can you start?",
    a: "Usually within 1–2 weeks. If it's urgent, get in touch and I'll let you know honestly.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative px-6 sm:px-10 lg:px-16 py-24 sm:py-32"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-10 h-px" style={{ background: "var(--gold)" }} />
            <span
              className="text-[11px] tracking-[0.32em] uppercase"
              style={{ color: "var(--gold)" }}
            >
              Frequently asked
            </span>
            <span className="w-10 h-px" style={{ background: "var(--gold)" }} />
          </div>
          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1] tracking-tight text-ink">
            <span className="font-medium">Good</span>{" "}
            <span className="font-light italic text-gradient-gold">
              questions.
            </span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className="rounded-xl overflow-hidden"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--line-soft)",
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 px-5 sm:px-6 py-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                >
                  <span className="font-display text-lg sm:text-xl text-ink leading-snug">
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ border: "1px solid var(--line)", color: "var(--gold)" }}
                  >
                    <Plus className="w-4 h-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-6 -mt-1 text-[15px] sm:text-base leading-relaxed text-ink-soft">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
