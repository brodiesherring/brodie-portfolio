import HeroSection from "@/components/hero-section";
import ProjectCard from "@/components/project-card";
import { useState } from "react";
import ContactSection from "../components/contact-section";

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
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const projects: Project[] = [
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
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
        </svg>
      ),
      accentColor: "from-blue-50 to-purple-50",
      miroEmbedUrl: "https://miro.com/app/live-embed/uXjVJex_-_Y=/?focusWidget=3458764634425915159&embedMode=view_only_without_ui&embedId=548558611970"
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
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
        </svg>
      ),
      accentColor: "from-green-50 to-teal-50",
      showVapiWidget: true,
      loomEmbedUrl: "https://www.loom.com/embed/24ef3fb1986143819099106fc28884f6?sid=1e2b7a89-2ead-426f-a394-5550d124fe75"
    },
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
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
        </svg>
      ),
      accentColor: "from-purple-50 to-pink-50",
      videoEmbedUrl: "https://www.youtube.com/embed/OUHiLn71wHA?si=W6WBWXs6EHzHzfzn"
    },
    {
      id: "mobile-health",
      title: "WellTrack Health App",
      subtitle: "Healthcare Mobile App • 2023",
      description: "A comprehensive health tracking application that helps users monitor vital signs, medications, and wellness goals with healthcare provider integration.",
      challenge: "Patients struggled to consistently track their health data and communicate effectively with healthcare providers between appointments.",
      solution: "Designed an intuitive health tracking app with smart reminders, data visualization, and secure provider communication features.",
      capabilities: [
        "Vital signs monitoring (blood pressure, heart rate, weight)",
        "Medication reminders with photo recognition",
        "Symptom logging with severity tracking",
        "Secure messaging with healthcare team",
        "Appointment scheduling and telehealth integration"
      ],
      impact: {
        metrics: [
          { value: "65%", label: "Improvement in medication adherence", color: "text-red-600" },
          { value: "50%", label: "Reduction in missed appointments", color: "text-orange-600" },
          { value: "4.8", label: "Average user rating", color: "text-green-600" }
        ]
      },
      imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
      imageAlt: "Healthcare mobile app design and medical devices",
      iconGradient: "from-red-500 to-orange-600",
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      ),
      accentColor: "from-red-50 to-orange-50"
    }
  ];

  const toggleProject = (projectId: string) => {
    setExpandedProject(expandedProject === projectId ? null : projectId);
  };

  return (
    <div className="bg-apple-light min-h-screen">
      <HeroSection />

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-apple-dark">
            Recent Work
          </h2>

          <div className="space-y-8">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isExpanded={expandedProject === project.id}
                onToggle={() => toggleProject(project.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-apple-gray">
            © 2024 Alex Morgan. Product Designer.
          </p>
        </div>
      </footer>
      {/* Vapi AI Widget */}
      <div dangerouslySetInnerHTML={{
        __html: `<vapi-widget 
          mode="chat" 
          theme="dark" 
          base-color="#000000" 
          accent-color="#14B8A6" 
          button-base-color="#000000" 
          button-accent-color="#ffffff" 
          radius="large" 
          size="full" 
          position="bottom-right" 
          main-label="TALK WITH AI" 
          start-button-text="Start" 
          end-button-text="End Call" 
          require-consent="false" 
          local-storage-key="vapi_widget_consent" 
          show-transcript="true" 
          public-key="c642ebce-d59c-4d12-8c75-3a970261bd13" 
          assistant-id="e4003728-49d8-4140-9a1e-44668cf745e1">
        </vapi-widget>`
      }} />
    </div>
  );
}