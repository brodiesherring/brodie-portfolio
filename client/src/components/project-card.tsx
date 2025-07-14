import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
  videoEmbedUrl?: string;
  loomEmbedUrl?: string;
}

interface ProjectCardProps {
  project: Project;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function ProjectCard({ project, isExpanded, onToggle }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.imageAlt}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-10 h-10 bg-gradient-to-r ${project.iconGradient} rounded-lg flex items-center justify-center`}>
              {project.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white drop-shadow-md">{project.title}</h3>
              <p className="text-gray-200 text-sm font-medium">{project.subtitle}</p>
            </div>
          </div>
        </div>
      </div>
      <div 
        className="p-6 cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <p className="text-apple-gray mb-4">
              {project.description}
            </p>
          </div>
          <div className="ml-4">
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-6 h-6 text-apple-gray" />
            </motion.div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              <div className="border-t border-gray-100 pt-6">
                {project.videoEmbedUrl && (
                  <div className="mb-6">
                    <div style={{position: 'relative', paddingBottom: '56.25%', height: 0}}>
                      <iframe 
                        src={project.videoEmbedUrl} 
                        frameBorder="0" 
                        webkitAllowFullScreen 
                        mozAllowFullScreen 
                        allowFullScreen 
                        style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}
                      />
                    </div>
                  </div>
                )}
                {project.loomEmbedUrl && (
                  <div className="mb-6">
                    <div style={{position: 'relative', paddingBottom: '62.5%', height: 0}}>
                      <iframe 
                        src={project.loomEmbedUrl} 
                        frameBorder="0" 
                        webkitAllowFullScreen 
                        mozAllowFullScreen 
                        allowFullScreen 
                        style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}
                      />
                    </div>
                  </div>
                )}
                
                {project.id === "saas-dashboard" && (
                  <div className="mb-6">
                    <h4 className="font-semibold mb-4 text-apple-dark">Call Analytics & Performance</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <img 
                          src="/images/call_log_details_1752420797957.png" 
                          alt="Call log details showing conversation analysis and data extraction"
                          className="w-full h-auto rounded-lg shadow-sm"
                        />
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <img 
                          src="/images/cost_breakdown_1752420797967.png" 
                          alt="Cost breakdown dashboard showing call cost distribution"
                          className="w-full h-auto rounded-lg shadow-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold mb-2 text-apple-dark">Challenge</h4>
                    <p className="text-apple-gray text-sm leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-apple-dark">Solution</h4>
                    <p className="text-apple-gray text-sm leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>
                
                {project.features && (
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-apple-dark">Key Features</h4>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {project.features.map((feature, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-3 text-center">
                          <div className="text-2xl mb-1">
                            {index === 0 ? "📊" : index === 1 ? "🎯" : index === 2 ? "🤖" : "🔒"}
                          </div>
                          <div className="text-xs font-medium text-apple-dark">{feature}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {project.improvements && (
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-apple-dark">Impact</h4>
                    <div className="space-y-3">
                      {project.improvements.map((improvement, index) => (
                        <div key={index} className="flex items-center gap-3 bg-gray-50 rounded-lg p-4">
                          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-sm text-apple-dark">{improvement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {project.capabilities && (
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-apple-dark">Key Capabilities</h4>
                    <div className="space-y-2">
                      {project.capabilities.map((capability, index) => (
                        <div key={index} className="flex items-center gap-3 text-sm">
                          <div className={`w-2 h-2 rounded-full ${
                            index === 0 ? "bg-red-500" : 
                            index === 1 ? "bg-orange-500" : 
                            index === 2 ? "bg-yellow-500" : 
                            index === 3 ? "bg-green-500" : "bg-blue-500"
                          }`}></div>
                          <span className="text-apple-dark">{capability}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                
                
                {project.miroEmbedUrl && (
                  <div className="mt-6">
                    <h4 className="font-semibold mb-4 text-apple-dark">Customer Journey Map</h4>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <iframe
                        width="100%"
                        height="496"
                        src={project.miroEmbedUrl}
                        frameBorder="0"
                        scrolling="no"
                        allow="fullscreen; clipboard-read; clipboard-write"
                        allowFullScreen
                        className="rounded-lg"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}
