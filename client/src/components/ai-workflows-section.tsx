import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";

const PDF_URL = "/ai-workflows.pdf";

const trends = [
  {
    title: "Platforms cutting out agencies",
    body: "Meta, TikTok, and leading platforms are now building direct-to-brand AI tools that handle everything from creative production to campaign optimisation. Agencies risk losing their place in the value chain as clients bypass traditional processes for instant access and scalable automation.",
  },
  {
    title: "Agencies competing with AI tools",
    body: "Automated design and copy tools are rapidly replacing routine creative work, shrinking opportunities for traditional service providers. Many freelancers and agencies are seeing demand shift toward faster, lower-cost AI solutions, challenging their ability to compete and differentiate.",
  },
];

const tools = [
  "Midjourney",
  "Runway",
  "Higgsfield",
  "Gemini",
  "Weavy",
  "Flora",
];

export default function AIWorkflowsSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 0.4], reduce ? [0, 0] : [80, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
  const bigQuoteY = useTransform(scrollYProgress, [0.2, 0.7], reduce ? [0, 0] : [60, -20]);

  return (
    <section
      ref={ref}
      id="ai-workflows"
      className="relative py-32 sm:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "10%",
          right: "-5%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(201,169,110,0.10) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Eyebrow + Title */}
        <motion.div
          className="mb-20 sm:mb-28"
          style={{ y: titleY, opacity: titleOpacity }}
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="w-12 h-px" style={{ background: "var(--gold)" }} />
            <span
              className="text-[11px] tracking-[0.32em] uppercase"
              style={{ color: "var(--gold)" }}
            >
              AI Workflows for Creatives
            </span>
          </div>

          <h2 className="font-display tracking-tight leading-[0.92] text-ink max-w-5xl">
            <span className="block text-[clamp(2.8rem,7vw,6rem)] font-medium">
              The best ideas need
            </span>
            <span className="block text-[clamp(2.8rem,7vw,6rem)] font-light italic mt-1">
              better systems —
            </span>
            <span className="block text-[clamp(2.8rem,7vw,6rem)] font-medium text-gradient-gold mt-1">
              not more time.
            </span>
          </h2>
        </motion.div>

        {/* Intro & Market trends */}
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 mb-24 sm:mb-32">
          {/* Intro copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-base sm:text-lg leading-relaxed text-ink-soft mb-6">
              I've spent over a decade in marketing — agency-side and client-side. I know
              exactly where the opportunities lie, and I've spent the last year deep in the
              tools rewriting how creative work gets made.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-ink-soft">
              Every creative team has the same challenge — more work, less time. These
              workflows were built to help you move faster, stay inspired, and maintain
              quality output, no matter the deadline.
            </p>
          </motion.div>

          {/* Market trends */}
          <div className="grid sm:grid-cols-2 gap-5">
            {trends.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="p-7 sm:p-8 rounded-2xl"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--line)",
                }}
              >
                <span
                  className="text-[10px] tracking-[0.3em] uppercase block mb-4"
                  style={{ color: "var(--gold)" }}
                >
                  Market shift {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-ink mb-4 leading-tight">
                  {t.title}
                </h3>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {t.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pull quote */}
        <motion.blockquote
          className="text-center max-w-4xl mx-auto mb-24 sm:mb-32 px-4"
          style={{ y: bigQuoteY }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span
            className="font-display text-7xl text-gold leading-none block mb-4"
            aria-hidden
          >
            “
          </span>
          <p className="font-display italic text-2xl sm:text-3xl lg:text-4xl leading-snug text-ink mb-6">
            For me, great creative isn't about software — it's about taste, vision, and
            smart iteration. My job is to help your team move faster, take more creative
            risks, and keep improving with every brief.
          </p>
          <footer className="text-[11px] tracking-[0.32em] uppercase text-ink-muted">
            — Brodie Sherring
          </footer>
        </motion.blockquote>

        {/* Tool stack */}
        <motion.div
          className="text-center mb-24 sm:mb-32"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span
            className="text-[10px] tracking-[0.3em] uppercase block mb-6"
            style={{ color: "var(--gold)" }}
          >
            The stack I work with
          </span>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-5 py-2 rounded-full text-sm font-medium text-ink-soft"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--line)",
                }}
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>

        {/* PDF Embed */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--line)",
          }}
        >
          <div className="px-6 sm:px-10 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-line">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-gold" />
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-ink leading-tight">
                  AI Workflows for Creative Agencies
                </h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  The full deck — read inline or download below.
                </p>
              </div>
            </div>
            <div className="flex gap-2 sm:gap-3 flex-shrink-0">
              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all"
                style={{
                  border: "1px solid var(--line)",
                  color: "var(--text-primary)",
                  background: "var(--surface-raised)",
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open
              </a>
              <a
                href={PDF_URL}
                download
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all"
                style={{ background: "var(--gold)", color: "var(--cream-soft)" }}
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </a>
            </div>
          </div>

          {isMobile ? (
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-10 text-center hover:bg-cream-deep transition-colors"
            >
              <FileText className="w-10 h-10 text-gold mx-auto mb-4" />
              <p className="font-display text-xl text-ink mb-1">View the full deck</p>
              <p className="text-sm text-ink-muted">
                Tap to open the PDF in a new tab
              </p>
            </a>
          ) : (
            <div
              className="w-full"
              style={{ height: "min(80vh, 900px)", background: "var(--cream-deep)" }}
            >
              <iframe
                src={`${PDF_URL}#view=FitH`}
                title="AI Workflows for Creative Agencies"
                className="w-full h-full"
                style={{ border: 0 }}
              />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
