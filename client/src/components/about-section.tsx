import { motion } from "framer-motion";
import portrait from "@assets/Brodie-Headshot-2019-SMALL_1752506192116.png";

export default function AboutSection() {
  return (
    <section
      id="about-story"
      className="relative px-6 sm:px-10 lg:px-16 py-24 sm:py-32"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.85fr_1fr] gap-12 lg:gap-20 items-center">
        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative order-1"
        >
          <div
            className="overflow-hidden rounded-2xl aspect-[4/5]"
            style={{ border: "1px solid var(--line)" }}
          >
            <img
              src={portrait}
              alt="Brodie Sherring"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div
            className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl pointer-events-none -z-10 hidden sm:block"
            style={{ border: "1px solid var(--gold)" }}
          />
        </motion.div>

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="order-2"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="w-10 h-px" style={{ background: "var(--gold)" }} />
            <span
              className="text-[11px] tracking-[0.32em] uppercase"
              style={{ color: "var(--gold)" }}
            >
              About
            </span>
          </div>

          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] tracking-tight text-ink mb-8">
            <span className="font-medium">Strategist by training,</span>{" "}
            <span className="font-light italic text-gradient-gold">
              builder by obsession.
            </span>
          </h2>

          <div className="space-y-5 text-[15px] sm:text-base leading-relaxed text-ink-soft max-w-xl">
            <p>
              I started in marketing, ran my own agency, and ended up where most
              operators don't — inside the build. Today I sit between strategy
              and engineering, designing systems that make small teams move like
              big ones.
            </p>
            <p>
              I've worked with founders, marketing leaders, and operations
              teams across e-commerce, B2B, B2C, retail, and creative agencies.
              The throughline: I take messy, manual processes and turn them into
              calm, automated systems people actually want to use.
            </p>
            <p>
              Lately, that means voice agents that book in real time,
              conversational AI that qualifies leads while you sleep, and AI
              workflows that compress a week of creative work into an
              afternoon — without losing the craft.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
