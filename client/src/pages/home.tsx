import HeroSection from "@/components/hero-section";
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
  description: string;
  challenge: string;
  solution: string;
  features?: string[];
  improvements?: string[];
  capabilities?: string[];
  impact: {
    metrics: Array<{
      value: string;
      label: string;
      color: string;
    }>;
  };
  imageUrl: string;
  imageAlt: string;
  additionalImages?: Array<{
    url: string;
    alt: string;
  }>;
  iconGradient: string;
  icon: React.ReactNode;
  accentColor: string;
  miroEmbedUrl?: string;
  showVapiWidget?: boolean;
  loomEmbedUrl?: string; // Added loomEmbedUrl
  youtubeEmbedUrl?: string; // Added youtubeEmbedUrl
  behindScenesImages?: Array<{
    url: string;
    alt: string;
  }>;
}

export default function Home() {

  const projects: Project[] = [
    {
      id: "saas-dashboard",
      title: "AI Voice Agent",
      subtitle: "AI Voice Agent Orchestration • 2024",
      description: "",
      challenge: "For this client demo, their restaurant was missing calls, bookings were getting lost, and staff when they did answer calls had less time for guests in the restaurant. Messages left for managers and following shifts were also getting lost resulting in an increase in customer complaints.",
      solution: "Built an AI voice agent that answers calls, handles bookings, and logs every conversation, giving owners clear insights into customer trends and freeing up staff hours during service.",

      impact: {
        metrics: [
          { value: "80%", label: "Reduction in report creation time", color: "text-emerald-600" },
          { value: "150%", label: "Increase in data-driven decisions", color: "text-teal-600" },
          { value: "92%", label: "User adoption rate", color: "text-slate-600" }
        ]
      },
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "Analytics dashboard design with charts and graphs",
      iconGradient: "from-emerald-600 to-teal-700",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
        </svg>
      ),
      accentColor: "from-emerald-50 to-teal-50",
      videoEmbedUrl: "https://www.youtube.com/embed/OUHiLn71wHA?si=W6WBWXs6EHzHzfzn",
      behindScenesImages: [
        {
          url: callLogDetails,
          alt: "Call log details showing voice waveform and booking analysis for restaurant reservation"
        },
        {
          url: costBreakdown,
          alt: "Cost breakdown showing call cost distribution with $0.59 total cost"
        }
      ]
    },
    {
      id: "conversational-ai",
      title: "Conversational AI",
      subtitle: "Conversational AI • 2025",
      description: "",
      challenge: "This buyers agent client was relying on offshore VA's to follow up with new leads manually and qualify them for a call with a sales rep. This often took days to complete and leads would often forget they had even reached out resulting in a low booking conversion rate.",
      solution: "I built an AI conversation agent directly in their CRM to instantly reach out to leads after they submitted a form. This ran through a structured qualification call script, handled questions, and locked in bookings, completely autonomously.",
      impact: {
        metrics: [
          { value: "75%", label: "Faster lead qualification", color: "text-amber-600" },
          { value: "3x", label: "Increase in booking rate", color: "text-yellow-600" },
          { value: "24/7", label: "Instant response time", color: "text-stone-600" }
        ]
      },
      imageUrl: conversationalAI1,
      imageAlt: "Conversational AI chat interface showing lead qualification",
      additionalImages: [
        {
          url: conversationalAI2,
          alt: "SMS conversation showing AI qualifying property investment leads"
        },
        {
          url: conversationalAI3,
          alt: "SMS conversation showing booking confirmation and appointment details"
        }
      ],
      iconGradient: "from-amber-600 to-yellow-700",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
        </svg>
      ),
      accentColor: "from-amber-50 to-yellow-50"
    },
    {
      id: "ecommerce-redesign",
      title: "AI Personalisation in B2B Outreach",
      subtitle: "Agency Lead Generation • 2023",
      description: "",
      challenge: "For my own agency, Hybrid Revenues, manually personalising outreach was slow, inconsistent, and couldn't scale. We needed a way to instantly pull clean industry data, find competitors, and tailor messaging for thousands of prospects.",
      solution: "Built an AI-powered system in Google Sheets that cleans data, identifies competitors, and auto-generates tailored outreach for prospects in seconds.",
      improvements: [
        "Instantly pinpoints each brand's exact niche and top competitors to make emails feel one-to-one",
        "Generates personalised PS lines that name-drop real competitors, boosting relevance and reply rates",
        "Cuts hours of manual research down to seconds by running everything through a smart AI + Google Sheets setup"
      ],
      impact: {
        metrics: [
          { value: "45%", label: "Reduction in cart abandonment", color: "text-emerald-600" },
          { value: "60%", label: "Increase in conversion rate", color: "text-teal-600" },
          { value: "35%", label: "Growth in repeat customers", color: "text-slate-600" }
        ]
      },
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "Sustainable products layout for e-commerce design",
      iconGradient: "from-slate-600 to-stone-700",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      ),
      accentColor: "from-slate-50 to-stone-100",
      loomEmbedUrl: "https://www.loom.com/embed/24ef3fb1986143819099106fc28884f6?sid=1e2b7a89-2ead-426f-a394-5550d124fe75"
    },
    {
      id: "fintech-app",
      title: "Detailed Customer Journey & Automation Map",
      subtitle: "Marketing Automation • 2024",
      description: "",
      challenge: "At Wizard Pharmacy there was no clear lifecycle map, causing uncertainty and missed marketing opportunities across our 7 key customer personas.",
      solution: "I created detailed persona journey maps for each of our 7 personas, bringing in insights from various departments. This enabled us to scale our marketing efforts with a clear roadmap at every stage of the journey.",

      impact: {
        metrics: [
          { value: "40%", label: "Increase in user engagement", color: "text-teal-600" },
          { value: "85%", label: "User satisfaction score", color: "text-emerald-600" },
          { value: "25%", label: "Improvement in financial habits", color: "text-stone-600" }
        ]
      },
      imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "FinanceFlow app design mockups on desk",
      iconGradient: "from-teal-600 to-emerald-700",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
        </svg>
      ),
      accentColor: "from-teal-50 to-emerald-50",
      miroEmbedUrl: "https://miro.com/app/live-embed/uXjVJex_-_Y=/?embedMode=view_only_without_ui&moveToViewport=-27119,-17939,70707,36511&embedId=417087345679"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-stone-50 to-emerald-50 min-h-screen">
      <HeroSection />
      
      {/* Projects Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-center mb-20 text-emerald-800"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Recent Work
          </motion.h2>

          <div className="space-y-40">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                {/* Project Section */}
                <div className={`rounded-2xl p-8 md:p-12 lg:p-16 bg-gradient-to-br ${project.accentColor} border border-stone-200 shadow-xl`}>
                  
                  {/* Project Header */}
                  <div className="mb-12">
                    <div className="flex flex-col md:flex-row items-start gap-8 mb-8">
                      <div className={`rounded-2xl p-4 bg-gradient-to-r ${project.iconGradient} shadow-lg flex-shrink-0`}>
                        {project.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-black text-emerald-800 mb-3">
                          {project.title}
                        </h3>
                        <p className="text-lg text-stone-600 mb-4 font-medium">
                          {project.subtitle}
                        </p>
                        {project.description && (
                          <p className="text-lg text-stone-700 leading-relaxed">
                            {project.description}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    {/* Challenge & Solution aligned with icon */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/80 rounded-xl p-6 border border-stone-200/50 shadow-md">
                        <h4 className="text-xl font-bold text-emerald-800 mb-4 flex items-center gap-2">
                          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                          Challenge
                        </h4>
                        <p className="text-stone-600 leading-relaxed">{project.challenge}</p>
                      </div>
                      <div className="bg-white/80 rounded-xl p-6 border border-stone-200/50 shadow-md">
                        <h4 className="text-xl font-bold text-emerald-800 mb-4 flex items-center gap-2">
                          <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                          Solution
                        </h4>
                        <p className="text-stone-600 leading-relaxed">{project.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Features/Improvements */}
                  {project.improvements && (
                    <div className="mb-12">
                      <h4 className="text-xl font-semibold text-apple-dark mb-6">Key Improvements</h4>
                      <div className="grid gap-4">
                        {project.improvements.map((improvement, idx) => (
                          <div key={idx} className="flex items-start gap-3 bg-white/50 rounded-xl p-4">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mt-3 flex-shrink-0"></span>
                            <p className="text-apple-gray leading-relaxed">{improvement}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Embedded Content */}
                  {(project.videoEmbedUrl || project.loomEmbedUrl || project.miroEmbedUrl) && (
                    <div className="bg-white/80 rounded-xl p-6 border border-stone-200/50 shadow-md mt-8">
                      <h4 className="text-xl font-bold text-emerald-800 mb-6">Project Demo</h4>
                      {project.videoEmbedUrl && (
                        <div className="aspect-video rounded-xl overflow-hidden bg-gray-100">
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
                        <div className="aspect-video rounded-xl overflow-hidden bg-gray-100">
                          <iframe
                            src={project.loomEmbedUrl}
                            title={`${project.title} Demo`}
                            allowFullScreen
                            className="w-full h-full"
                          />
                        </div>
                      )}
                      {project.miroEmbedUrl && (
                        <div className="aspect-video rounded-xl overflow-hidden bg-gray-100">
                          <iframe
                            src={project.miroEmbedUrl}
                            title={`${project.title} Demo`}
                            allowFullScreen
                            className="w-full h-full"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Behind the Scenes Section */}
                  {project.behindScenesImages && (
                    <div className="bg-white/80 rounded-xl p-6 border border-stone-200/50 shadow-md mt-8">
                      <h4 className="text-xl font-bold text-emerald-800 mb-6">Behind the Scenes</h4>
                      <div className="grid md:grid-cols-2 gap-6">
                        {project.behindScenesImages.map((image, index) => (
                          <div key={index} className="bg-stone-50 rounded-lg p-4 border border-stone-200">
                            <img 
                              src={image.url} 
                              alt={image.alt}
                              className="w-full h-auto rounded-lg shadow-sm"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Results Section for Conversational AI */}
                  {project.id === "conversational-ai" && (
                    <div className="bg-white/70 rounded-2xl p-6 border border-white/50 mb-6">
                      <h4 className="text-xl font-semibold text-apple-dark mb-6">Results</h4>
                      <div className="grid gap-4">
                        <div className="flex items-center gap-3">
                          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                          <p className="text-apple-gray"><strong>36% increase in new leads</strong></p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          <p className="text-apple-gray"><strong>17% increase in Discovery Calls booked</strong></p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                          <p className="text-apple-gray"><strong>17 recovered leads</strong></p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Image Gallery */}
                  {project.additionalImages && project.additionalImages.length > 0 && (
                    <div className="bg-white/70 rounded-2xl p-6 border border-white/50">
                      <h4 className="text-xl font-semibold text-apple-dark mb-6">Conversation Examples</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="rounded-xl overflow-hidden bg-gray-100">
                          <img 
                            src={project.imageUrl} 
                            alt={project.imageAlt}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                        {project.additionalImages.map((image, idx) => (
                          <div key={idx} className="rounded-xl overflow-hidden bg-gray-100">
                            <img 
                              src={image.url} 
                              alt={image.alt}
                              className="w-full h-auto object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-apple-gray">© 2025 Brodie Sherring. AI & Automation.</p>
        </div>
      </footer>
    </div>
  );
}