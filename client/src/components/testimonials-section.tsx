import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Brodie completely transformed our lead qualification process. What used to take our team days now happens instantly, and our booking rate has tripled.",
    name: "Sarah Chen",
    role: "Head of Acquisition",
    company: "PropertyPath Buyers Agency",
  },
  {
    quote:
      "He doesn't just recommend AI tools — he understands creative quality and builds the systems that maintain it at speed. That combination is rare.",
    name: "James Whitfield",
    role: "Founder",
    company: "Whitfield & Co.",
  },
  {
    quote:
      "The AI workflow Brodie set up for our content team saved us at least 15 hours a week. We're producing more, at higher quality, with less stress.",
    name: "Mia Torres",
    role: "Creative Director",
    company: "Elevate Agency",
  },
  {
    quote:
      "Sharp strategist, sharper builder. Brodie sat with our pharmacy team, mapped every persona, and shipped the systems to actually run it. A unicorn.",
    name: "Daniel Ng",
    role: "Marketing Lead",
    company: "Wizard Pharmacy",
  },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 0.4], reduce ? [0, 0] : [60, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section
      ref={ref}
      id="testimonials"
      className="relative py-32 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "30%",
          left: "-10%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          className="mb-16 sm:mb-24 text-center"
          style={{ y: headingY, opacity: headingOpacity }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-10 h-px" style={{ background: "var(--gold)" }} />
            <span
              className="text-[11px] tracking-[0.32em] uppercase"
              style={{ color: "var(--gold)" }}
            >
              Testimonials
            </span>
            <span className="w-10 h-px" style={{ background: "var(--gold)" }} />
          </div>
          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-tight tracking-tight text-ink">
            <span className="font-medium">In their</span>{" "}
            <span className="italic font-light text-gradient-gold">own words.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.7,
                delay: (i % 2) * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="relative p-8 sm:p-10 rounded-2xl flex flex-col"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--line)",
              }}
            >
              <span
                className="font-display text-7xl leading-none text-gold absolute top-4 right-6 select-none opacity-40"
                aria-hidden
              >
                “
              </span>

              <blockquote className="font-display italic text-xl sm:text-2xl leading-snug text-ink mb-8 flex-grow">
                {t.quote}
              </blockquote>

              <figcaption className="flex items-center gap-3 pt-6 border-t border-line-soft">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-display text-sm font-semibold flex-shrink-0"
                  style={{
                    background: "var(--gold)",
                    color: "var(--cream-soft)",
                  }}
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-medium text-ink leading-tight">
                    {t.name}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">
                    {t.role} · {t.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
