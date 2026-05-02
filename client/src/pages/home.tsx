import HeroSection from "@/components/hero-section";
import ContactSection from "@/components/contact-section";
import NavBar from "@/components/nav-bar";
import { motion } from "framer-motion";
import conversationalAI1 from "@assets/IMG_5608_1752508830001.png";
import conversationalAI2 from "@assets/IMG_5609_1752508830002.png";
import conversationalAI3 from "@assets/IMG_5610_1752512626998.png";
import costBreakdown from "@assets/cost_breakdown_1752510231109.png";
import callLogDetails from "@assets/call_log_details_1752510231109.png";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  tagColor: string;
  challenge: string;
  solution: string;
  improvements?: string[];
  impact: {
    metrics: Array<{ value: string; label: string }>;
  };
  imageUrl: string;
  imageAlt: string;
  additionalImages?: Array<{ url: string; alt: string }>;
  accentColor: string;
  glowColor: string;
  borderColor: string;
  miroEmbedUrl?: string;
  loomEmbedUrl?: string;
  videoEmbedUrl?: string;
  behindScenesImages?: Array<{ url: string; alt: string }>;
}

export default function Home() {
  const projects: Project[] = [
    {
      id: "saas-dashboard",
      title: "AI Voice Agent",
      subtitle: "AI Voice Agent Orchestration",
      tag: "2024",
      tagColor: "cyan",
      challenge:
        "For this client demo, their restaurant was missing calls, bookings were getting lost, and staff when they did answer calls had less time for guests in the restaurant. Messages left for managers and following shifts were also getting lost resulting in an increase in customer complaints.",
      solution:
        "Built an AI voice agent that answers calls, handles bookings, and logs every conversation, giving owners clear insights into customer trends and freeing up staff hours during service.",
      impact: {
        metrics: [
          { value: "80%", label: "Reduction in report creation time" },
          { value: "150%", label: "Increase in data-driven decisions" },
          { value: "92%", label: "User adoption rate" },
        ],
      },
      imageUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "AI voice agent dashboard",
      accentColor: "rgba(0,245,255,0.06)",
      glowColor: "rgba(0,245,255,0.12)",
      borderColor: "rgba(0,245,255,0.15)",
      videoEmbedUrl: "https://www.youtube.com/embed/OUHiLn71wHA?si=W6WBWXs6EHzHzfzn",
      behindScenesImages: [
        { url: callLogDetails, alt: "Call log details showing voice waveform and booking analysis" },
        { url: costBreakdown, alt: "Cost breakdown showing call cost distribution" },
      ],
    },
    {
      id: "conversational-ai",
      title: "Conversational AI",
      subtitle: "Conversational AI Lead Qualification",
      tag: "2025",
      tagColor: "violet",
      challenge:
        "This buyers agent client was relying on offshore VA's to follow up with new leads manually and qualify them for a call with a sales rep. This often took days to complete and leads would often forget they had even reached out resulting in a low booking conversion rate.",
      solution:
        "I built an AI conversation agent directly in their CRM to instantly reach out to leads after they submitted a form. This ran through a structured qualification call script, handled questions, and locked in bookings, completely autonomously.",
      impact: {
        metrics: [
          { value: "75%", label: "Faster lead qualification" },
          { value: "3x", label: "Increase in booking rate" },
          { value: "24/7", label: "Instant response time" },
        ],
      },
      imageUrl: conversationalAI1,
      imageAlt: "Conversational AI chat interface showing lead qualification",
      additionalImages: [
        { url: conversationalAI2, alt: "SMS conversation showing AI qualifying property investment leads" },
        { url: conversationalAI3, alt: "SMS conversation showing booking confirmation and appointment details" },
      ],
      accentColor: "rgba(147,51,234,0.06)",
      glowColor: "rgba(147,51,234,0.12)",
      borderColor: "rgba(147,51,234,0.2)",
    },
    {
      id: "ecommerce-redesign",
      title: "AI Personalisation in B2B Outreach",
      subtitle: "Agency Lead Generation",
      tag: "2023",
      tagColor: "amber",
      challenge:
        "For my own agency, Hybrid Revenues, manually personalising outreach was slow, inconsistent, and couldn't scale. We needed a way to instantly pull clean industry data, find competitors, and tailor messaging for thousands of prospects.",
      solution:
        "Built an AI-powered system in Google Sheets that cleans data, identifies competitors, and auto-generates tailored outreach for prospects in seconds.",
      improvements: [
        "Instantly pinpoints each brand's exact niche and top competitors to make emails feel one-to-one",
        "Generates personalised PS lines that name-drop real competitors, boosting relevance and reply rates",
        "Cuts hours of manual research down to seconds by running everything through a smart AI + Google Sheets setup",
      ],
      impact: {
        metrics: [
          { value: "45%", label: "Reduction in research time" },
          { value: "60%", label: "Increase in reply rate" },
          { value: "35%", label: "Growth in booked meetings" },
        ],
      },
      imageUrl:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "AI B2B outreach system in Google Sheets",
      accentColor: "rgba(251,191,36,0.05)",
      glowColor: "rgba(251,191,36,0.1)",
      borderColor: "rgba(251,191,36,0.2)",
      loomEmbedUrl:
        "https://www.loom.com/embed/24ef3fb1986143819099106fc28884f6?sid=1e2b7a89-2ead-426f-a394-5550d124fe75",
    },
    {
      id: "fintech-app",
      title: "Customer Journey & Automation Map",
      subtitle: "Marketing Automation",
      tag: "2024",
      tagColor: "cyan",
      challenge:
        "At Wizard Pharmacy there was no clear lifecycle map, causing uncertainty and missed marketing opportunities across our 7 key customer personas.",
      solution:
        "I created detailed persona journey maps for each of our 7 personas, bringing in insights from various departments. This enabled us to scale our marketing efforts with a clear roadmap at every stage of the journey.",
      impact: {
        metrics: [
          { value: "40%", label: "Increase in user engagement" },
          { value: "85%", label: "User satisfaction score" },
          { value: "25%", label: "Marketing efficiency gain" },
        ],
      },
      imageUrl:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "Customer journey and automation mapping",
      accentColor: "rgba(0,245,255,0.06)",
      glowColor: "rgba(0,245,255,0.12)",
      borderColor: "rgba(0,245,255,0.15)",
      miroEmbedUrl:
        "https://miro.com/app/live-embed/uXjVJex_-_Y=/?embedMode=view_only_without_ui&moveToViewport=-27119,-17939,70707,36511&embedId=417087345679",
    },
  ];

  const tagStyles: Record<string, { text: string; bg: string; border: string }> = {
    cyan: {
      text: "text-cyan-400",
      bg: "rgba(0,245,255,0.08)",
      border: "rgba(0,245,255,0.2)",
    },
    violet: {
      text: "text-violet-400",
      bg: "rgba(147,51,234,0.1)",
      border: "rgba(147,51,234,0.25)",
    },
    amber: {
      text: "text-amber-400",
      bg: "rgba(251,191,36,0.08)",
      border: "rgba(251,191,36,0.2)",
    },
  };

  const metricAccent: Record<string, string> = {
    cyan: "text-cyan-400",
    violet: "text-violet-400",
    amber: "text-amber-400",
  };

  return (
    <div style={{ background: "hsl(220, 20%, 6%)", minHeight: "100vh" }}>
      <NavBar />
      <HeroSection />

      {/* Section divider */}
      <div className="section-divider mx-8 my-0" />

      {/* Projects */}
      <section id="work" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "10%",
            right: "-10%",
            width: "500px",
            height: "500px",
            background: "radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-5"
              style={{
                border: "1px solid rgba(0,245,255,0.2)",
                color: "rgba(0,245,255,0.8)",
                background: "rgba(0,245,255,0.05)",
              }}
            >
              Selected work
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white">
              Recent Projects
            </h2>
          </motion.div>

          <div className="space-y-10">
            {projects.map((project, index) => {
              const tag = tagStyles[project.tagColor];
              const accent = metricAccent[project.tagColor];

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.05 * index }}
                  viewport={{ once: true, margin: "-80px" }}
                >
                  <div
                    className="rounded-3xl overflow-hidden transition-all duration-500 hover:scale-[1.008]"
                    style={{
                      background: project.accentColor,
                      border: `1px solid ${project.borderColor}`,
                      boxShadow: `0 0 60px ${project.glowColor}`,
                    }}
                  >
                    <div className="p-8 md:p-10 lg:p-12">
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-8">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3 flex-wrap">
                            <span
                              className={`text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full ${tag.text}`}
                              style={{ background: tag.bg, border: `1px solid ${tag.border}` }}
                            >
                              {project.tag}
                            </span>
                            <span className="text-white/35 text-sm">{project.subtitle}</span>
                          </div>
                          <h3 className="font-display text-2xl md:text-3xl text-white">
                            {project.title}
                          </h3>
                        </div>

                        {/* Metric pills */}
                        <div className="flex gap-3 flex-shrink-0 flex-wrap sm:flex-nowrap">
                          {project.impact.metrics.slice(0, 2).map((m) => (
                            <div
                              key={m.label}
                              className="text-center px-4 py-2 rounded-xl"
                              style={{
                                background: "rgba(255,255,255,0.04)",
                                border: "1px solid rgba(255,255,255,0.07)",
                              }}
                            >
                              <div className={`font-display text-xl ${accent}`}>{m.value}</div>
                              <div className="text-white/35 text-xs mt-0.5 max-w-[90px] leading-tight">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Challenge & Solution */}
                      <div className="grid md:grid-cols-2 gap-5 mb-8">
                        <div
                          className="rounded-2xl p-5"
                          style={{
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.06)",
                          }}
                        >
                          <div className="flex items-center gap-2 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                            <h4 className="font-semibold text-white/80 text-sm tracking-wide uppercase text-xs">
                              Challenge
                            </h4>
                          </div>
                          <p className="text-white/55 leading-relaxed text-sm">{project.challenge}</p>
                        </div>
                        <div
                          className="rounded-2xl p-5"
                          style={{
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.06)",
                          }}
                        >
                          <div className="flex items-center gap-2 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <h4 className="font-semibold text-white/80 text-sm tracking-wide uppercase text-xs">
                              Solution
                            </h4>
                          </div>
                          <p className="text-white/55 leading-relaxed text-sm">{project.solution}</p>
                        </div>
                      </div>

                      {/* Improvements */}
                      {project.improvements && (
                        <div className="mb-8">
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
                            Key Outcomes
                          </h4>
                          <div className="space-y-2.5">
                            {project.improvements.map((item, i) => (
                              <div key={i} className="flex items-start gap-3">
                                <span
                                  className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold ${accent}`}
                                  style={{ background: "rgba(255,255,255,0.06)" }}
                                >
                                  {i + 1}
                                </span>
                                <p className="text-white/60 text-sm leading-relaxed">{item}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Conversational AI results */}
                      {project.id === "conversational-ai" && (
                        <div
                          className="rounded-2xl p-5 mb-8"
                          style={{
                            background: "rgba(255,255,255,0.02)",
                            border: "1px solid rgba(255,255,255,0.06)",
                          }}
                        >
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
                            Verified Results
                          </h4>
                          <div className="space-y-2">
                            {[
                              { dot: "bg-emerald-400", text: "36% increase in new leads" },
                              { dot: "bg-cyan-400", text: "17% increase in Discovery Calls booked" },
                              { dot: "bg-amber-400", text: "17 recovered leads" },
                            ].map(({ dot, text }) => (
                              <div key={text} className="flex items-center gap-3">
                                <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
                                <p className="text-white/65 text-sm font-medium">{text}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Embedded media */}
                      {(project.videoEmbedUrl || project.loomEmbedUrl || project.miroEmbedUrl) && (
                        <div className="mb-8">
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
                            Project Demo
                          </h4>
                          <div
                            className="rounded-2xl overflow-hidden"
                            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                          >
                            {project.videoEmbedUrl && (
                              <div className="aspect-video bg-black">
                                <iframe
                                  src={project.videoEmbedUrl}
                                  title={`${project.title} Demo`}
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                  className="w-full h-full"
                                />
                              </div>
                            )}
                            {project.loomEmbedUrl && (
                              <div className="aspect-video bg-black">
                                <iframe
                                  src={project.loomEmbedUrl}
                                  title={`${project.title} Demo`}
                                  allowFullScreen
                                  className="w-full h-full"
                                />
                              </div>
                            )}
                            {project.miroEmbedUrl && (
                              <div className="aspect-video bg-black">
                                <iframe
                                  src={project.miroEmbedUrl}
                                  title={`${project.title} Demo`}
                                  allowFullScreen
                                  className="w-full h-full"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Behind-the-scenes images */}
                      {project.behindScenesImages && (
                        <div className="mb-8">
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
                            Behind the Scenes
                          </h4>
                          <div className="grid md:grid-cols-2 gap-4">
                            {project.behindScenesImages.map((img, i) => (
                              <div
                                key={i}
                                className="rounded-xl overflow-hidden"
                                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                              >
                                <img
                                  src={img.url}
                                  alt={img.alt}
                                  className="w-full h-auto"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Additional images (conversation examples) */}
                      {project.additionalImages && project.additionalImages.length > 0 && (
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
                            Conversation Examples
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div
                              className="rounded-xl overflow-hidden"
                              style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                            >
                              <img
                                src={project.imageUrl}
                                alt={project.imageAlt}
                                className="w-full h-auto object-cover"
                              />
                            </div>
                            {project.additionalImages.map((img, i) => (
                              <div
                                key={i}
                                className="rounded-xl overflow-hidden"
                                style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                              >
                                <img
                                  src={img.url}
                                  alt={img.alt}
                                  className="w-full h-auto object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section divider */}
      <div className="section-divider mx-8" />

      <ContactSection />

      {/* Footer */}
      <footer
        className="py-10 px-6 text-center"
        style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
      >
        <p className="text-white/25 text-sm">
          © 2025 Brodie Sherring. AI & Automation.
        </p>
      </footer>
    </div>
  );
}
