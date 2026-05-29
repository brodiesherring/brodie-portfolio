import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ExternalLink } from "lucide-react";
import HeroSection from "@/components/hero-section";
import ContactSection from "@/components/contact-section";
import NavBar from "@/components/nav-bar";
import PdfFlipBook from "@/components/pdf-flipbook";
import PhoneThread from "@/components/phone-thread";

import conversationalAI1 from "@assets/IMG_5608_1752508830001.png";
const conversationalAIThread = "/conversational-ai-thread.png";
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
  role: string;
  challenge: string;
  solution: string;
  improvements?: string[];
  metrics: Array<{ value: string; label: string }>;
  imageUrl: string;
  imageAlt: string;
  additionalImages?: Array<{ url: string; alt: string }>;
  phoneThread?: Array<{ url: string; alt: string }>;
  phoneCaption?: string;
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
    role: "Lead build · Strategy + delivery",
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
    role: "Solo build · Voice infra + CRM",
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
      { url: callLogDetails, alt: "Call log details — voice waveform and booking analysis" },
      { url: costBreakdown, alt: "Cost breakdown — call cost distribution" },
    ],
  },
  {
    id: "conversational-ai",
    number: "03",
    year: "2025",
    title: "Conversational AI",
    subtitle: "Conversational AI Lead Qualification",
    role: "Solo build · Inside the client's CRM",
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
    phoneThread: [
      {
        url: conversationalAIThread,
        alt: "SMS conversation — AI qualifies a property investment lead and books the appointment end-to-end",
      },
    ],
    phoneCaption: "Form submission · AI qualification · Booking confirmed",
  },
  {
    id: "ai-b2b-outreach",
    number: "04",
    year: "2023",
    title: "AI Personalisation in B2B Outreach",
    subtitle: "Agency Lead Generation",
    role: "Founder + builder · Hybrid Revenues",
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
    role: "Marketing lead · Strategy + delivery",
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

function ProjectCard({
  project,
  index,
  nextProject,
}: {
  project: Project;
  index: number;
  nextProject?: Project;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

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
    !project.phoneThread?.length && !!project.additionalImages?.length;

  const surfaceClass = index % 2 === 0 ? "case-surface-a" : "case-surface-b";

  return (
    <article
      ref={ref}
      id={project.id}
      className="relative px-4 sm:px-6 lg:px-10 py-4 sm:py-6 scroll-mt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className={`relative max-w-7xl mx-auto rounded-3xl overflow-hidden ${surfaceClass} px-6 sm:px-10 lg:px-16 py-10 sm:py-12 lg:py-14`}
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
          className="mb-6 lg:mb-8 flex items-baseline gap-6"
          style={{ opacity: numberOpacity }}
        >
          <span
            className="font-display text-6xl sm:text-8xl lg:text-9xl leading-none font-light"
            style={{
              color: "transparent",
              WebkitTextStroke: "1px var(--gold)",
            }}
          >
            {project.number}
          </span>
          <div className="flex flex-col gap-1">
            <span
              className="text-[11px] sm:text-[10px] tracking-[0.3em] uppercase"
              style={{ color: "var(--gold)" }}
            >
              Case · {project.year}
            </span>
            <span className="font-display italic text-base sm:text-lg text-ink-muted">
              {project.subtitle}
            </span>
            <span className="text-[11px] tracking-[0.18em] uppercase text-ink-muted/80 mt-1">
              {project.role}
            </span>
          </div>
        </motion.div>

        {(project.pdfEmbedUrl || project.videoEmbedUrl || project.loomEmbedUrl || project.miroEmbedUrl) ? (
          /* Stacked full-width layout for PDF / video / Loom / Miro projects */
          <>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1] sm:leading-[0.95] tracking-tight text-ink mb-8">
                {project.title}
              </h3>
            </motion.div>

            {/* Full-width primary media */}
            <motion.div
              className="mb-10"
              style={{ y: mediaY, scale: mediaScale }}
            >
              {project.pdfEmbedUrl ? (
                <PdfFlipBook
                  url={project.pdfEmbedUrl}
                  title={project.pdfTitle ?? project.title}
                />
              ) : project.videoEmbedUrl ? (
                <div
                  className="rounded-2xl overflow-hidden aspect-video"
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
              ) : project.loomEmbedUrl ? (
                <div
                  className="rounded-2xl overflow-hidden aspect-video"
                  style={{ border: "1px solid var(--line)" }}
                >
                  <iframe
                    src={project.loomEmbedUrl}
                    className="w-full h-full"
                    style={{ border: 0 }}
                    allow="fullscreen; autoplay; clipboard-write"
                    allowFullScreen
                    title={`${project.title} — Loom walkthrough`}
                  />
                </div>
              ) : project.miroEmbedUrl ? (
                <div
                  className="rounded-2xl overflow-hidden aspect-[16/10]"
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
              ) : null}
            </motion.div>

            {/* Text content below */}
            <motion.div
              className="grid sm:grid-cols-3 gap-6 sm:gap-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
            >
              <div>
                <span
                  className="text-[11px] tracking-[0.3em] uppercase block mb-3"
                  style={{ color: "var(--gold)" }}
                >
                  The challenge
                </span>
                <p className="text-[15px] sm:text-sm leading-relaxed text-ink-soft">
                  {project.challenge}
                </p>
              </div>
              <div>
                <span
                  className="text-[11px] tracking-[0.3em] uppercase block mb-3"
                  style={{ color: "var(--gold)" }}
                >
                  The solution
                </span>
                <p className="text-[15px] sm:text-sm leading-relaxed text-ink-soft">
                  {project.solution}
                </p>
              </div>
              {project.improvements && (
                <div>
                  <span
                    className="text-[11px] tracking-[0.3em] uppercase block mb-3"
                    style={{ color: "var(--gold)" }}
                  >
                    What we shipped
                  </span>
                  <ul className="space-y-2">
                    {project.improvements.map((imp) => (
                      <li
                        key={imp}
                        className="text-[15px] sm:text-sm leading-relaxed text-ink-soft flex items-start gap-2"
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
            </motion.div>
          </>
        ) : (
          /* All other projects: two-column grid */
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
              <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1] sm:leading-[0.95] tracking-tight text-ink mb-6 sm:mb-8">
                {project.title}
              </h3>

              <div className="mb-6">
                <span
                  className="text-[11px] sm:text-[10px] tracking-[0.3em] uppercase block mb-3"
                  style={{ color: "var(--gold)" }}
                >
                  The challenge
                </span>
                <div className="prose-card">
                  <p className="relative text-[15px] sm:text-base leading-relaxed text-ink-soft">
                    {project.challenge}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <span
                  className="text-[11px] sm:text-[10px] tracking-[0.3em] uppercase block mb-3"
                  style={{ color: "var(--gold)" }}
                >
                  The solution
                </span>
                <div className="prose-card">
                  <p className="relative text-[15px] sm:text-base leading-relaxed text-ink-soft">
                    {project.solution}
                  </p>
                </div>
              </div>

              {project.improvements && (
                <div className="mb-8">
                  <span
                    className="text-[11px] sm:text-[10px] tracking-[0.3em] uppercase block mb-3"
                    style={{ color: "var(--gold)" }}
                  >
                    What we shipped
                  </span>
                  <ul
                    className="rounded-xl p-5 space-y-3"
                    style={{
                      background: "var(--surface-raised)",
                      border: "1px solid var(--line-soft)",
                    }}
                  >
                    {project.improvements.map((imp) => (
                      <li
                        key={imp}
                        className="text-[15px] sm:text-sm leading-relaxed text-ink-soft flex items-start gap-3"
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
            </motion.div>

            {/* Media column */}
            <div className={isReversed ? "lg:[direction:ltr]" : ""}>
              <motion.div
                className="relative"
                style={{ y: mediaY, scale: mediaScale }}
              >
                {project.phoneThread?.length ? (
                  <div className="py-4 sm:py-6">
                    <PhoneThread
                      images={project.phoneThread}
                      caption={project.phoneCaption}
                    />
                  </div>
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
                )}
              </motion.div>
            </div>
          </div>
        )}

        {hasExtras && (
          <div className="pt-6 mt-6 sm:pt-8 sm:mt-8 border-t border-line-soft grid sm:grid-cols-2 gap-5 sm:gap-6">
            {project.additionalImages?.map((img) => (
              <div
                key={img.url}
                className="overflow-hidden rounded-xl"
                style={{ border: "1px solid var(--line)" }}
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className="w-full h-auto"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}

        {nextProject && (
          <a
            href={`#${nextProject.id}`}
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector(`#${nextProject.id}`)
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="mt-8 sm:mt-10 group flex items-center justify-between gap-4 pt-5 border-t border-line-soft hover:border-gold transition-colors"
          >
            <div className="flex flex-col">
              <span
                className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase"
                style={{ color: "var(--gold)" }}
              >
                Next case · {nextProject.number}
              </span>
              <span className="font-display italic text-xl sm:text-2xl text-ink mt-1 group-hover:text-gold transition-colors">
                {nextProject.title}
              </span>
            </div>
            <span
              className="font-display text-2xl sm:text-3xl text-gold transform transition-transform group-hover:translate-x-1"
              aria-hidden
            >
              →
            </span>
          </a>
        )}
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
          <div className="px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 max-w-7xl mx-auto">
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
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              nextProject={projects[i + 1]}
            />
          ))}
        </section>

        <div className="section-divider max-w-3xl mx-auto" />

        <ContactSection />

        {/* Footer */}
        <footer
          className="px-6 sm:px-10 lg:px-16 pt-16 pb-10 border-t"
          style={{ borderColor: "var(--line-soft)" }}
        >
          <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="font-display text-lg text-ink font-semibold">
                  Brodie
                </span>
                <span className="font-display text-lg italic text-gold">
                  Sherring
                </span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed max-w-xs">
                AI &amp; automation specialist. Building systems that make small
                teams move like big ones.
              </p>
            </div>

            <div>
              <div
                className="text-[10px] tracking-[0.28em] uppercase mb-3"
                style={{ color: "var(--gold)" }}
              >
                Explore
              </div>
              <ul className="space-y-2 text-sm text-ink-muted">
                <li><a href="#about-story" className="hover:text-gold transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
                <li><a href="#work" className="hover:text-gold transition-colors">Work</a></li>
                <li><a href="#testimonials" className="hover:text-gold transition-colors">Testimonials</a></li>
                <li><a href="#faq" className="hover:text-gold transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <div
                className="text-[10px] tracking-[0.28em] uppercase mb-3"
                style={{ color: "var(--gold)" }}
              >
                Contact
              </div>
              <ul className="space-y-2 text-sm text-ink-muted">
                <li>
                  <a href="mailto:brodiesherring@gmail.com" className="hover:text-gold transition-colors">
                    brodiesherring@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:+61400152193" className="hover:text-gold transition-colors">
                    +61 400 152 193
                  </a>
                </li>
                <li className="text-ink-muted/80">Perth, Australia · GMT+8</li>
              </ul>
            </div>

            <div>
              <div
                className="text-[10px] tracking-[0.28em] uppercase mb-3"
                style={{ color: "var(--gold)" }}
              >
                Elsewhere
              </div>
              <ul className="space-y-2 text-sm text-ink-muted">
                <li>
                  <a
                    href="https://www.linkedin.com/in/brodiesherring"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
                  >
                    LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="max-w-7xl mx-auto pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ borderColor: "var(--line-soft)" }}
          >
            <p className="text-xs tracking-wider uppercase text-ink-muted">
              © {new Date().getFullYear()} Brodie Sherring · Built with care
            </p>
            <p className="text-xs text-ink-muted">
              Open to new projects — May 2026
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
