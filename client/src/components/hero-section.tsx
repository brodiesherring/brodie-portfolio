import { motion } from "framer-motion";
import headshotImage from "@assets/Brodie-Headshot-2019-SMALL_1752506192116.png";

export default function HeroSection() {
  return (
    <section className="py-8 sm:py-12 lg:py-20 flex items-center justify-center px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto w-full">
        <motion.h1 
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-12 leading-tight text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-700 bg-clip-text text-transparent font-black">
            AI & Automation for
          </span>
          <span className="block bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 bg-clip-text text-transparent font-black">
            Business Impact
          </span>
        </motion.h1>
        
        <motion.div 
          className="bg-gradient-to-br from-slate-100 via-blue-50 to-emerald-50 rounded-3xl p-8 md:p-12 lg:p-16 border-2 border-slate-200 shadow-2xl relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          {/* Retro decorative elements */}
          <div className="absolute top-4 right-4 w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-30 blur-xl animate-pulse"></div>
          <div className="absolute bottom-4 left-4 w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full opacity-30 blur-lg animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 w-40 h-40 bg-gradient-to-br from-slate-300 to-gray-400 rounded-full opacity-15 blur-2xl transform -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16">
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-indigo-400 to-slate-400 rounded-full blur-lg opacity-80 animate-pulse"></div>
                <img 
                  src={headshotImage}
                  alt="Brodie Sherring - Professional headshot"
                  className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full object-cover shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </motion.div>
            
            <motion.div 
              className="flex-1 flex items-center relative z-10"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            >
              <div className="bg-gradient-to-r from-white/90 to-slate-50/90 backdrop-blur-sm rounded-3xl p-8 border-2 border-slate-200 shadow-2xl">
                <p className="text-xl sm:text-2xl lg:text-3xl text-gray-900 leading-relaxed text-center md:text-left font-bold">
                  <span className="text-3xl">👋</span> Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-black">Brodie Sherring</span>. I love building business systems and in recent years, using AI to deliver experiences and outcomes that feel like <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent font-black">magic!</span> ✨ I've led CRM rollouts, built conversational agents, and redesigned marketing processes, not just for my own business, but for dozens of other clients across e-commerce, B2B, B2C, and retail. I'm not your standard operator. I've got a unique mix of strategic thinking and technical ability that helps me cut through the noise and focus on solving high stakes problems. 🚀
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}