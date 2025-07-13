import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";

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
}

interface ProjectCardProps {
  project: Project;
  isExpanded: boolean;
  onToggle: () => void;
}

export default function ProjectCard({ project, isExpanded, onToggle }: ProjectCardProps) {
  const widgetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Ensure Vapi scripts are loaded
    if (project.showVapiWidget && typeof window !== 'undefined') {
      // Check if scripts are already loaded
      if (!document.querySelector('script[src*="vapi"]')) {
        console.log('Vapi scripts not found in DOM');
      }
    }
  }, [project.showVapiWidget]);

  const openVapiChat = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('Button clicked - attempting to open Vapi chat');
    
    // Remove existing widget if any
    const existingWidget = document.querySelector('vapi-widget');
    if (existingWidget) {
      console.log('Removing existing widget');
      existingWidget.remove();
    }

    try {
      // Create the widget element
      const vapiWidget = document.createElement('vapi-widget') as any;
      
      // Set all required attributes
      vapiWidget.setAttribute('public-key', 'c642ebce-d59c-4d12-8c75-3a970261bd13');
      vapiWidget.setAttribute('assistant-id', 'e4003728-49d8-4140-9a1e-44668cf745e1');
      vapiWidget.setAttribute('mode', 'chat');
      vapiWidget.setAttribute('theme', 'light');
      vapiWidget.setAttribute('base-color', '#ffffff');
      vapiWidget.setAttribute('accent-color', '#14B8A6');
      vapiWidget.setAttribute('button-base-color', '#000000');
      vapiWidget.setAttribute('button-accent-color', '#ffffff');
      vapiWidget.setAttribute('radius', 'large');
      vapiWidget.setAttribute('size', 'full');
      vapiWidget.setAttribute('position', 'bottom-right');
      vapiWidget.setAttribute('main-label', 'TALK WITH AI');
      vapiWidget.setAttribute('start-button-text', 'Start');
      vapiWidget.setAttribute('end-button-text', 'End Call');
      vapiWidget.setAttribute('require-consent', 'true');
      vapiWidget.setAttribute('local-storage-key', 'vapi_widget_consent');
      vapiWidget.setAttribute('show-transcript', 'true');

      console.log('Created widget element:', vapiWidget);
      
      // Append to body
      document.body.appendChild(vapiWidget);
      widgetRef.current = vapiWidget;
      
      // Try to trigger the widget to show
      setTimeout(() => {
        const addedWidget = document.querySelector('vapi-widget') as any;
        console.log('Widget in DOM after timeout:', addedWidget);
        
        // Try to call the show method if it exists
        if (addedWidget && typeof addedWidget.show === 'function') {
          addedWidget.show();
        }
        
        // Also try to dispatch a click event on the widget
        if (addedWidget) {
          addedWidget.click();
        }
      }, 100);
      
    } catch (error) {
      console.error('Error creating Vapi widget:', error);
      
      // Fallback: Try to use a simple chat interface
      alert('AI Chat widget is not available. Please check if the Vapi scripts are properly loaded.');
    }
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div 
        className="p-8 cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${project.iconGradient} rounded-xl flex items-center justify-center`}>
                {project.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-apple-dark">{project.title}</h3>
                <p className="text-apple-gray text-sm">{project.subtitle}</p>
              </div>
            </div>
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
            <div className="px-8 pb-8">
              <div className="border-t border-gray-100 pt-6">
                <img 
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  className="rounded-xl w-full h-64 object-cover mb-6" 
                />
                
                {project.showVapiWidget && (
                  <div className="mb-6">
                    <h4 className="font-semibold mb-4 text-apple-dark">Interactive AI Assistant</h4>
                    <div className="bg-gray-50 rounded-xl p-6">
                      <div className="text-center">
                        <div className="mb-4">
                          <MessageCircle className="w-12 h-12 text-teal-600 mx-auto mb-3" />
                          <p className="text-apple-gray text-sm mb-4">
                            Ask questions about this project and get detailed insights from our AI assistant.
                          </p>
                        </div>
                        <Button
                          onClick={openVapiChat}
                          className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 mx-auto"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Start AI Chat
                        </Button>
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
                    <h4 className="font-semibold mb-3 text-apple-dark">Design Improvements</h4>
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
                
                <div className={`bg-gradient-to-r ${project.accentColor} rounded-xl p-6`}>
                  <h4 className="font-semibold mb-2 text-apple-dark">
                    {project.id === "mobile-health" ? "Health Outcomes" : 
                     project.id === "saas-dashboard" ? "Business Impact" : "Impact"}
                  </h4>
                  <div className="grid sm:grid-cols-3 gap-4 text-center">
                    {project.impact.metrics.map((metric, index) => (
                      <div key={index}>
                        <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                        <div className="text-xs text-apple-gray">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                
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
