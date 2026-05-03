import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ChevronDown, ExternalLink } from "lucide-react";
import HeroSection from "@/components/hero-section";
import TestimonialsSection from "@/components/testimonials-section";
import ContactSection from "@/components/contact-section";
import NavBar from "@/components/nav-bar";
import PdfFlipBook from "@/components/pdf-flipbook";

import conversationalAI1 from "@assets/IMG_5608_1752508830001.png";
import conversationalAI2 from "@assets/IMG_5609_1752508830002.png";
import conversationalAI3 from "@assets/IMG_5610_1752512626998.png";
import costBreakdown from "@assets/cost_breakdown_1752510231109.png";
import callLogDetails from "@assets/call_log_details_1752510231109.png";
import weavyImage from "@assets/weavy-Magnific_Upscale-2025-10-24_at_13.39.28_1777735935590.png";
import targetedElement from "@assets/targeted_element_1752501500846.png";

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
      { value: "80%", label: "Reduction in report creation time" },
      { value: "150%", label: "Increase in data-driven decisions" },
      { value: "92%", label: "User adoption rate" },
    ],
    imageUrl: callLogDetails,
    imageAlt: "Call log details — voice waveform and booking analysis",
    videoEmbedUrl:
      "https://www.youtube.com/embed/OUHiLn71wHA?si=W6WBWXs6EHzHzfzn",
    additionalImages: [
      { url: costBreakdown, alt: "Cost breakdown — call cost distribution" },
    ],
  },
  {
    id: "conversational-ai",
    number: "03",
    year: "2025",
    title: "Conversational AI",
    subtitle: "Conversational AI Lead Qualification",
    challenge:
      "This buyers agent client was relying on offshore VA's to follow up with new leads manually and qualify them for a call with a sales rep. This often took days to complete and leads would often forget they had even reached out resulting in a low booking conversion rate.",
    solution:
      "I built an AI conversation agent directly in their CRM to instantly reach out to leads after they submitted a form. This ran through a structured qualification call script, handled questions, and locked in bookings, completely autonomously.",
    metrics: [
      { value: "75%", label: "Faster lead qualification" },
      { value: "3×", label: "Increase in booking rate" },
      { value: "24/7", label: "Instant response time" },
    ],
    imageUrl: conversationalAI1,
    imageAlt: "Conversational AI chat interface — lead qualification",
    additionalImages: [
      {
        url: conversationalAI2,
        alt: "SMS conversation — AI qualifying property investment leads",
      },
      {
        url: conversationalAI3,
        alt: "SMS conversation — booking confirmation and appointment details",
      },
    ],
  },
  {
    id: "ai-b2b-outreach",
    number: "04",
    year: "2023",
    title: "AI Personalisation in B2B Outreach",
    subtitle: "Agency Lead Generation",
    challenge:
      "For my own agency, Hybrid Revenues, manually personalising outreach was slow, inconsistent, and couldn't scale. We needed a way to instantly pull clean industry data, find competitors, and tailor messaging for thousands of prospects.",
    solution:
      "Built an AI-powered system in Google Sheets that cleans data, identifies competitors, and auto-generates tailored outreach for prospects in seconds.",
    improvements: [
      "Instantly pinpoints each brand's exact niche and top competitors to make emails feel one-to-one",
      "Generates personalised PS lines that name-drop real competitors, boosting relevance and reply rates",
      "Cuts hours of manual research down to seconds by running everything through a smart AI + Google Sheets setup",
    ],
    metrics: [
      { value: "45%", label: "Reduction in research time" },
      { value: "60%", label: "Increase in reply rate" },
      { value: "35%", label: "Growth in booked meetings" },
    ],
    imageUrl: targetedElement,
    imageAlt: "AI B2B outreach system in Google Sheets",
    loomEmbedUrl:
      "https://www.loom.com/embed/24ef3fb1986143819099106fc28884f6?sid=1e2b7a89-2ead-426f-a394-5550d124fe75",
  },
  {
    id: "pharmacy-customer-journey",
    number: "05",
    year: "2024",
    title: "Customer Journey & Automation Map",
    subtitle: "Marketing Automation",
    challenge:
      "At Wizard Pharmacy there was no clear lifecycle map, causing uncertainty and missed marketing opportunities across our 7 key customer personas.",
    solution:
      "I created detailed persona journey maps for each of our 7 personas, bringing in insights from various departments. This enabled us to scale our marketing efforts with a clear roadmap at every stage of the journey.",
    metrics: [
      { value: "40%", label: "Increase in user engagement" },
      { value: "85%", label: "User satisfaction score" },
      { value: "25%", label: "Marketing efficiency gain" },
    ],
    imageUrl: weavyImage,
    imageAlt: "Customer journey and automation map (Miro board)",
    miroEmbedUrl:
      "https://miro.com/app/live-embed/uXjVJex_-_Y=/?embedMode=view_only_without_ui&moveToViewport=-27119,-17939,70707,36511&embedId=417087345679",
  },
];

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
    !!project.loomEmbedUrl ||
    !!project.videoEmbedUrl;

  const surfaceClass = index % 2 === 0 ? "case-surface-a" : "case-surface-b";

  return (
    <article
      ref={ref}
      id={project.id}
      className="relative px-4 sm:px-6 lg:px-10 py-10 sm:py-14 scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className={`relative max-w-7xl mx-auto rounded-3xl overflow-hidden ${surfaceClass} px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24`}
        style={{ border: "1px solid var(--line-soft)" }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-10 right-10 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--gold), transparent)",
            opacity: 0.5,
          }}
        />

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

            <div className="mb-6">
              <span
                className="text-[10px] tracking-[0.3em] uppercase block mb-3"
                style={{ color: "var(--gold)" }}
              >
                The challenge
              </span>
              <div className="prose-card">
                <p className="relative text-base leading-relaxed text-ink-soft">
                  {project.challenge}
                </p>
              </div>
            </div>

            <div className="mb-6">
              <span
                className="text-[10px] tracking-[0.3em] uppercase block mb-3"
                style={{ color: "var(--gold)" }}
              >
                The solution
              </span>
              <div className="prose-card">
                <p className="relative text-base leading-relaxed text-ink-soft">
                  {project.solution}
                </p>
              </div>
            </div>

            {project.improvements && (
              <div className="mb-8">
                <span
                  className="text-[10px] tracking-[0.3em] uppercase block mb-3"
                  style={{ color: "var(--gold)" }}
                >
                  What we shipped
                </span>
                <ul
                  className="rounded-xl p-5 space-y-2.5"
                  style={{
                    background: "var(--surface-raised)",
                    border: "1px solid var(--line-soft)",
                  }}
                >
                  {project.improvements.map((imp) => (
                    <li
                      key={imp}
                      className="text-sm text-ink-soft flex items-start gap-3"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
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
                <PdfFlipBook
                  url={project.pdfEmbedUrl}
                  title={project.pdfTitle ?? project.title}
                />
              ) : project.miroEmbedUrl ? (
                <>
                  <div
                    className="overflow-hidden rounded-2xl aspect-[16/10]"
                    style={{ border: "1px solid var(--line)" }}
                  >
                    <iframe
                      src={project.miroEmbedUrl}
                      className="w-full h-full"
                      style={{ border: 0 }}
                      allowFullScreen
                      title={`${project.title} — Miro board`}
                    />
                  </div>
                  <div
                    className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl pointer-events-none -z-10 hidden sm:block"
                    style={{ border: "1px solid var(--gold)" }}
                  />
                </>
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
            {project.videoEmbedUrl && (
              <div
                className="sm:col-span-2 rounded-xl overflow-hidden aspect-video"
                style={{ border: "1px solid var(--line)" }}
              >
                <iframe
                  src={project.videoEmbedUrl}
                  className="w-full h-full"
                  style={{ border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  title={`${project.title} — Video`}
                />
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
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
