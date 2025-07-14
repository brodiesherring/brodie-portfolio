import HeroSection from "@/components/hero-section";
import { motion } from "framer-motion";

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
  iconGradient: string;
  icon: React.ReactNode;
  accentColor: string;
  miroEmbedUrl?: string;
  showVapiWidget?: boolean;
  loomEmbedUrl?: string; // Added loomEmbedUrl
  youtubeEmbedUrl?: string; // Added youtubeEmbedUrl
}

export default function Home() {

  const projects: Project[] = [
    {
      id: "saas-dashboard",
      title: "AI Voice Agent",
      subtitle: "AI Voice Agent Orchestration • 2024",
      description: "An AI voice agent that handles inbound calls, answers questions about the venue, menu, and events, takes bookings, and gives provides full visibility into call analytics and customer trends.",
      challenge: "Busy periods meant calls were missed, bookings were lost, and staff had less time for guests in the restaurant, with no clear way to track customer interactions.",
      solution: "Built an AI voice agent that answers calls, handles bookings, and logs every conversation, giving owners clear insights into customer trends and freeing up staff hours during service.",

      impact: {
        metrics: [
          { value: "80%", label: "Reduction in report creation time", color: "text-purple-600" },
          { value: "150%", label: "Increase in data-driven decisions", color: "text-pink-600" },
          { value: "92%", label: "User adoption rate", color: "text-indigo-600" }
        ]
      },
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "Analytics dashboard design with charts and graphs",
      iconGradient: "from-purple-500 to-pink-600",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
        </svg>
      ),
      accentColor: "from-purple-50 to-pink-50",
      videoEmbedUrl: "https://www.youtube.com/embed/OUHiLn71wHA?si=W6WBWXs6EHzHzfzn"
    },
    {
      id: "ecommerce-redesign",
      title: "AI Personalisation in B2B Outreach",
      subtitle: "Agency Lead Generation • 2023",
      description: "Turned hours of manual research into seconds by using AI and Google Sheets to crank out accurate, ultra-personalized B2B emails that actually get replies.",
      challenge: "Manually personalising outreach was slow, inconsistent, and couldn't scale. We needed a way to instantly pull clean industry data, find competitors, and tailor messaging for thousands of leads.",
      solution: "Built an AI-powered system in Google Sheets that cleans data, identifies competitors, and auto-generates tailored outreach for prospects in seconds.",
      improvements: [
        "Instantly pinpoints each brand's exact niche and top competitors to make emails feel one-to-one",
        "Generates personalised PS lines that name-drop real competitors, boosting relevance and reply rates",
        "Cuts hours of manual research down to seconds by running everything through a smart AI + Google Sheets setup"
      ],
      impact: {
        metrics: [
          { value: "45%", label: "Reduction in cart abandonment", color: "text-green-600" },
          { value: "60%", label: "Increase in conversion rate", color: "text-teal-600" },
          { value: "35%", label: "Growth in repeat customers", color: "text-blue-600" }
        ]
      },
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "Sustainable products layout for e-commerce design",
      iconGradient: "from-green-500 to-teal-600",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      ),
      accentColor: "from-green-50 to-teal-50",
      loomEmbedUrl: "https://www.loom.com/embed/24ef3fb1986143819099106fc28884f6?sid=1e2b7a89-2ead-426f-a394-5550d124fe75"
    },
    {
      id: "fintech-app",
      title: "Detailed Customer Journey & Automation Map",
      subtitle: "Marketing Automation • 2024",
      description: "Mapped end-to-end customer journeys for key pharmacy personas, designing targeted automations that made our marketing more relevant and scalable.",
      challenge: "No clear customer lifecycle map, causing uncertainty and missed marketing opportunities across key pharmacy personas.",
      solution: "Developed detailed persona journey maps and automation flows to unify marketing, unlock opportunities, and scale growth.",

      impact: {
        metrics: [
          { value: "40%", label: "Increase in user engagement", color: "text-blue-600" },
          { value: "85%", label: "User satisfaction score", color: "text-purple-600" },
          { value: "25%", label: "Improvement in financial habits", color: "text-green-600" }
        ]
      },
      imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "FinanceFlow app design mockups on desk",
      iconGradient: "from-blue-500 to-purple-600",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
        </svg>
      ),
      accentColor: "from-blue-50 to-purple-50",
      miroEmbedUrl: "https://miro.com/app/live-embed/uXjVJex_-_Y=/?focusWidget=3458764634425915159&embedMode=view_only_without_ui&embedId=548558611970"
    }
  ];

  return (
    <div className="bg-apple-light min-h-screen">
      <HeroSection />
      
      {/* Projects Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            className="text-3xl sm:text-4xl font-bold text-center mb-20 text-apple-dark"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Recent Work
          </motion.h2>

          <div className="space-y-32">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                {/* Project Section */}
                <div className={`rounded-3xl p-8 md:p-12 lg:p-16 bg-gradient-to-br ${project.accentColor} border border-gray-200 shadow-lg`}>
                  
                  {/* Project Header */}
                  <div className="flex flex-col lg:flex-row items-start gap-8 mb-12">
                    <div className={`rounded-2xl p-4 bg-gradient-to-r ${project.iconGradient} shadow-lg flex-shrink-0`}>
                      {project.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold text-apple-dark mb-3">
                        {project.title}
                      </h3>
                      <p className="text-lg text-apple-gray mb-4 font-medium">
                        {project.subtitle}
                      </p>
                      <p className="text-lg text-apple-dark leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Challenge & Solution */}
                  <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-white/70 rounded-2xl p-6 border border-white/50">
                      <h4 className="text-xl font-semibold text-apple-dark mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                        Challenge
                      </h4>
                      <p className="text-apple-gray leading-relaxed">{project.challenge}</p>
                    </div>
                    <div className="bg-white/70 rounded-2xl p-6 border border-white/50">
                      <h4 className="text-xl font-semibold text-apple-dark mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        Solution
                      </h4>
                      <p className="text-apple-gray leading-relaxed">{project.solution}</p>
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

                  {/* Impact Metrics */}
                  <div className="mb-12">
                    <h4 className="text-xl font-semibold text-apple-dark mb-6">Impact</h4>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {project.impact.metrics.map((metric, idx) => (
                        <div key={idx} className="bg-white/70 rounded-xl p-6 text-center border border-white/50">
                          <div className={`text-3xl font-bold ${metric.color} mb-2`}>
                            {metric.value}
                          </div>
                          <p className="text-sm text-apple-gray font-medium">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Embedded Content */}
                  {(project.videoEmbedUrl || project.loomEmbedUrl || project.miroEmbedUrl) && (
                    <div className="bg-white/70 rounded-2xl p-6 border border-white/50">
                      <h4 className="text-xl font-semibold text-apple-dark mb-6">Project Demo</h4>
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