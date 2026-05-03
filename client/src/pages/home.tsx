import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ChevronDown, ExternalLink, Download, FileText } from "lucide-react";
import HeroSection from "@/components/hero-section";
import TestimonialsSection from "@/components/testimonials-section";
import ContactSection from "@/components/contact-section";
import NavBar from "@/components/nav-bar";

import conversationalAI1 from "@assets/IMG_5608_1752508830001.png";
import conversationalAI2 from "@assets/IMG_5609_1752508830002.png";
import conversationalAI3 from "@assets/IMG_5610_1752512626998.png";
import costBreakdown from "@assets/cost_breakdown_1752510231109.png";
import callLogDetails from "@assets/call_log_details_1752510231109.png";
import weavyImage from "@assets/weavy-Magnific_Upscale-2025-10-24_at_13.39.28_1777735935590.png";

interface Project {
  id: string;
  number: string;
  year: string;
  title: string;
  subtitle: string;
  challenge: string;
  solution: string;
  improvements?: string[];
  metrics: Array<{ value: string; label: string }>;
  imageUrl: string;
  imageAlt: string;
  additionalImages?: Array<{ url: string; alt: string }>;
  miroEmbedUrl?: string;
  loomEmbedUrl?: string;
  videoEmbedUrl?: string;
  pdfEmbedUrl?: string;
  pdfTitle?: string;
}

const projects: Project[] = [
  {
    id: "ai-workflows-creatives",
    number: "01",
    year: "2025",
    title: "AI Workflows for Creatives",
    subtitle: "Productised offering for creative agencies",
    challenge:
      "Creative agencies face two compounding pressures. Platforms like Meta and TikTok are building direct-to-brand AI tools that bypass agencies entirely, while AI design and copy tools are rapidly replacing routine creative work. The result is shrinking margins and a real risk of being cut out of the value chain.",
    solution:
      "Built a productised offering for creative agencies — pulling the best AI tooling (Midjourney, Runway, Higgsfield, Gemini, Weavy, Flora) into repeatable workflows that let creative teams move faster without sacrificing taste. The full deck below walks through the pitch, the workflows, and the rollout playbook.",
    improvements: [
      "Repeatable AI-assisted creative workflows",
      "Tool selection across image, video, and copy",
      "Pitch and positioning for agency leadership",
      "Hands-on rollout playbook for creative teams",
    ],
    metrics: [
      { value: "6+", label: "Tools integrated" },
      { value: "10+", label: "Workflows built" },
      { value: "10yr", label: "Marketing experience" },
    ],
    imageUrl: weavyImage,
    imageAlt: "AI Workflows for Creatives — sample output",
    pdfEmbedUrl: "/ai-workflows.pdf",
    pdfTitle: "AI Workflows for Creative Agencies",
  },
  {
    id: "ai-voice-agent",
    number: "02",
    year: "2024",
    title: "AI Voice Agent",
    subtitle: "AI Voice Agent Orchestration",
    challenge:
      "For this client demo, their restaurant was missing calls, bookings were getting lost, and staff when they did answer calls had less time for guests in the restaurant. Messages left for managers and following shifts were also getting lost resulting in an increase in customer complaints.",
    solution:
      "Built an AI voice agent that answers calls, handles bookings, and logs every conversation, giving owners clear insights into customer trends and freeing up staff hours during service.",
    metrics: [
      { value: "80%", label: "Reduction in report time" },
      { value: "150%", label: "More data-driven decisions" },
      { value: "24/7", label: "Booking availability" },
    ],
    imageUrl: conversationalAI1,
    imageAlt: "AI Voice Agent — conversation interface",
    additionalImages: [
      { url: conversationalAI2, alt: "AI Voice Agent — call flow" },
      { url: conversationalAI3, alt: "AI Voice Agent — dashboard" },
      { url: costBreakdown, alt: "Cost breakdown analysis" },
      { url: callLogDetails, alt: "Call log details" },
    ],
  },
  {
    id: "buyers-agency-automation",
    number: "03",
    year: "2024",
    title: "Buyer's Agency Automation",
    subtitle: "End-to-end lead workflow",
    challenge:
      "A buyer's agency was juggling spreadsheets, email threads and ad hoc messages. Leads were slipping through the cracks and there was no clear view of what stage each client was in.",
    solution:
      "Designed and built an end-to-end automation across CRM, email, and SMS — from initial enquiry through qualification, appointment booking, and contract signing — with a single dashboard giving the team a live view of every deal.",
    improvements: [
      "Centralised CRM with automatic lead scoring",
      "Two-way SMS and email sequences for nurture",
      "Calendar booking with auto-reminders",
      "Live pipeline dashboard for the team",
    ],
    metrics: [
      { value: "3×", label: "Booking rate increase" },
      { value: "12h", label: "Saved per week" },
      { value: "100%", label: "Lead visibility" },
    ],
    imageUrl: costBreakdown,
    imageAlt: "Buyer's agency automation dashboard",
  },
  {
    id: "pharmacy-customer-journey",
    number: "04",
    year: "2023",
    title: "Pharmacy Customer Journey",
    subtitle: "Persona-driven workflow design",
    challenge:
      "A national pharmacy chain wanted to automate parts of the customer journey, but the team didn't have a shared, end-to-end view of how customers actually moved through it. Different teams owned different stages.",
    solution:
      "Sat with marketing, retail, and pharmacist teams to map the full customer journey across personas — then turned that map into a phased automation roadmap, identifying where AI and CRM workflows would deliver the highest impact.",
    improvements: [
      "Personas mapped across acquisition, conversion, retention",
      "Touchpoint inventory across SMS, email, app, in-store",
      "Prioritised automation roadmap by ROI",
      "Shared single source of truth for all teams",
    ],
    metrics: [
      { value: "5", label: "Personas mapped" },
      { value: "40+", label: "Touchpoints" },
      { value: "1", label: "Source of truth" },
    ],
    imageUrl: callLogDetails,
    imageAlt: "Customer journey workflow",
  },
  {
    id: "marketing-automation-suite",
    number: "05",
    year: "2023",
    title: "Marketing Automation Suite",
    subtitle: "CRM, lifecycle, and reporting",
    challenge:
      "An e-commerce client was running disconnected campaigns across email, SMS and ads with no view of true lifetime value and no automated retention flows.",
    solution:
      "Implemented a full marketing automation stack — CRM consolidation, lifecycle email and SMS journeys, and a reporting layer that tied campaign spend to revenue per customer cohort.",
    improvements: [
      "Unified CRM across channels",
      "Automated lifecycle journeys (welcome, win-back, VIP)",
      "Cohort-based revenue reporting",
      "Reduced manual campaign setup by 70%",
    ],
    metrics: [
      { value: "70%", label: "Less manual work" },
      { value: "2.4×", label: "Repeat purchase lift" },
      { value: "1", label: "Source of truth" },
    ],
    imageUrl: conversationalAI3,
    imageAlt: "Marketing automation dashboard",
  },
];

function PdfEmbed({ url, title }: { url: string; title: string }) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{ background: "var(--surface)", border: "1px solid var(--line)" }}
    >
      <div className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 border-b border-line">
        <div className="flex items-center gap-2 min-w-0">
          <FileText className="w-4 h-4 text-gold flex-shrink-0" />
          <span className="text-xs sm:text-sm font-medium text-ink truncate">
            {title}
          </span>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all"
            style={{
              border: "1px solid var(--line)",
              color: "var(--text-primary)",
              background: "var(--surface-raised)",
            }}
            aria-label="Open PDF"
          >
            <ExternalLink className="w-3 h-3" /> Open
          </a>
          <a
            href={url}
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium"
            style={{ background: "var(--gold)", color: "var(--cream-soft)" }}
            aria-label="Download PDF"
          >
            <Download className="w-3 h-3" /> Download
          </a>
        </div>
      </div>

      {isMobile ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="block p-10 text-center hover:bg-cream-deep transition-colors"
        >
          <FileText className="w-9 h-9 text-gold mx-auto mb-3" />
          <p className="font-display text-lg text-ink mb-1">View the full deck</p>
          <p className="text-xs text-ink-muted">Tap to open the PDF in a new tab</p>
        </a>
      ) : (
        <iframe
          src={`${url}#view=FitH`}
          title={title}
          className="w-full"
          style={{ border: 0, height: "min(70vh, 720px)", background: "var(--cream-deep)" }}
        />
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const mediaY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduce ? [0, 0, 0] : [40, 0, -40],
  );
  const mediaScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.97, 1.02]);
  const numberOpacity = useTransform(scrollYProgress, [0, 0.4], [0.4, 1]);

  const isReversed = index % 2 === 1;
  const hasExtras =
    !!project.additionalImages?.length ||
    !!project.miroEmbedUrl ||
    !!project.loomEmbedUrl ||
    !!project.videoEmbedUrl;

  return (
    <article
      ref={ref}
      id={project.id}
      className="relative py-20 sm:py-28 lg:py-36 px-6 sm:px-10 lg:px-16 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Big project number */}
        <motion.div
          className="mb-10 lg:mb-14 flex items-baseline gap-6"
          style={{ opacity: numberOpacity }}
        >
          <span
            className="font-display text-7xl sm:text-8xl lg:text-9xl leading-none font-light"
            style={{
              color: "transparent",
              WebkitTextStroke: "1px var(--gold)",
            }}
          >
            {project.number}
          </span>
          <div className="flex flex-col gap-1">
            <span
              className="text-[10px] tracking-[0.3em] uppercase"
              style={{ color: "var(--gold)" }}
            >
              Case · {project.year}
            </span>
            <span className="font-display italic text-lg text-ink-muted">
              {project.subtitle}
            </span>
          </div>
        </motion.div>

        <div
          className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-start ${
            isReversed ? "lg:[direction:rtl]" : ""
          }`}
        >
          {/* Text column */}
          <motion.div
            className={`flex flex-col ${isReversed ? "lg:[direction:ltr]" : ""}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight text-ink mb-8">
              {project.title}
            </h3>

            <div className="mb-8">
              <span
                className="text-[10px] tracking-[0.3em] uppercase block mb-3"
                style={{ color: "var(--gold)" }}
              >
                The challenge
              </span>
              <p className="text-base leading-relaxed text-ink-soft">
                {project.challenge}
              </p>
            </div>

            <div className="mb-8">
              <span
                className="text-[10px] tracking-[0.3em] uppercase block mb-3"
                style={{ color: "var(--gold)" }}
              >
                The solution
              </span>
              <p className="text-base leading-relaxed text-ink-soft">
                {project.solution}
              </p>
            </div>

            {project.improvements && (
              <div className="mb-8">
                <span
                  className="text-[10px] tracking-[0.3em] uppercase block mb-3"
                  style={{ color: "var(--gold)" }}
                >
                  What we shipped
                </span>
                <ul className="space-y-2">
                  {project.improvements.map((imp) => (
                    <li
                      key={imp}
                      className="text-sm text-ink-soft flex items-start gap-3"
                    >
                      <span
                        className="w-1 h-1 rounded-full mt-2 flex-shrink-0"
                        style={{ background: "var(--gold)" }}
                      />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-8 border-t border-line-soft">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-gold leading-none mb-2">
                    {m.value}
                  </div>
                  <div className="text-[10px] tracking-[0.2em] uppercase text-ink-muted leading-snug">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {hasExtras && (
              <button
                onClick={() => setExpanded((v) => !v)}
                className="mt-8 self-start inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-gold hover:text-ink transition-colors"
              >
                {expanded ? "Hide details" : "View more"}
                <motion.span animate={{ rotate: expanded ? 180 : 0 }}>
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </button>
            )}
          </motion.div>

          {/* Media column with sticky parallax */}
          <div className={isReversed ? "lg:[direction:ltr]" : ""}>
            <motion.div
              className="relative"
              style={{ y: mediaY, scale: mediaScale }}
            >
              {project.pdfEmbedUrl ? (
                <PdfEmbed
                  url={project.pdfEmbedUrl}
                  title={project.pdfTitle ?? project.title}
                />
              ) : (
                <>
                  <div
                    className="overflow-hidden rounded-2xl"
                    style={{ border: "1px solid var(--line)" }}
                  >
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      className="w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                  <div
                    className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl pointer-events-none -z-10 hidden sm:block"
                    style={{ border: "1px solid var(--gold)" }}
                  />
                </>
              )}
            </motion.div>
          </div>
        </div>

        {/* Expanded extras */}
        <motion.div
          initial={false}
          animate={{
            height: expanded ? "auto" : 0,
            opacity: expanded ? 1 : 0,
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="pt-12 mt-12 border-t border-line-soft grid sm:grid-cols-2 gap-6">
            {project.additionalImages?.map((img) => (
              <div
                key={img.url}
                className="overflow-hidden rounded-xl"
                style={{ border: "1px solid var(--line)" }}
              >
                <img src={img.url} alt={img.alt} className="w-full h-auto" loading="lazy" />
              </div>
            ))}
            {project.miroEmbedUrl && (
              <div
                className="sm:col-span-2 rounded-xl overflow-hidden aspect-video"
                style={{ border: "1px solid var(--line)" }}
              >
                <iframe
                  src={project.miroEmbedUrl}
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allow="fullscreen; clipboard-read; clipboard-write"
                  allowFullScreen
                  title={`${project.title} — Miro board`}
                />
              </div>
            )}
            {project.loomEmbedUrl && (
              <div
                className="sm:col-span-2 rounded-xl overflow-hidden aspect-video"
                style={{ border: "1px solid var(--line)" }}
              >
                <iframe
                  src={project.loomEmbedUrl}
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  title={`${project.title} — Loom`}
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="bg-cream text-ink min-h-screen">
      <NavBar />

      <main>
        <HeroSection />

        <div className="section-divider max-w-3xl mx-auto" />

        {/* Work / Projects */}
        <section id="work" className="relative">
          <div className="px-6 sm:px-10 lg:px-16 pt-24 sm:pt-32 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-12 h-px" style={{ background: "var(--gold)" }} />
                <span
                  className="text-[11px] tracking-[0.32em] uppercase"
                  style={{ color: "var(--gold)" }}
                >
                  Selected Work
                </span>
              </div>
              <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] tracking-tight text-ink">
                <span className="font-medium">Case studies that</span>
                <br />
                <span className="font-light italic text-gradient-gold">
                  ship and scale.
                </span>
              </h2>
            </motion.div>
          </div>

          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </section>

        <div className="section-divider max-w-3xl mx-auto" />

        <TestimonialsSection />

        <div className="section-divider max-w-3xl mx-auto" />

        <ContactSection />

        {/* Footer */}
        <footer
          className="px-6 sm:px-10 lg:px-16 py-10 border-t"
          style={{ borderColor: "var(--line-soft)" }}
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-base text-ink-soft">
                Brodie
              </span>
              <span className="font-display text-base italic text-gold">
                Sherring
              </span>
            </div>
            <p className="text-xs tracking-wider uppercase text-ink-muted">
              © {new Date().getFullYear()} · Built with care
            </p>
            <a
              href="https://www.linkedin.com/in/brodiesherring"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-ink-muted hover:text-gold transition-colors"
            >
              LinkedIn <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
