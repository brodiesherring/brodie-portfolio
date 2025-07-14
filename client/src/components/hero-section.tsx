import { motion } from "framer-motion";
import headshotImage from "@assets/Brodie-Headshot-2019-SMALL_1752506192116.png";

export default function HeroSection() {
  return (
    <section className="py-8 sm:py-12 lg:py-20 flex items-center justify-center px-4 sm:px-6 lg:px-12 bg-gradient-to-br from-stone-50 to-emerald-50">
      <div className="max-w-7xl mx-auto w-full">
        <motion.h1 
          className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-12 leading-tight text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-emerald-800 block">
            AI & Automation for
          </span>
          <span className="block text-emerald-800">
            Business Impact
          </span>
        </motion.h1>
        
        <motion.div 
          className="bg-gradient-to-br from-white to-stone-50 rounded-2xl p-8 md:p-12 lg:p-16 border border-stone-200 shadow-xl relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16">
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            >
              <img 
                src={headshotImage}
                alt="Brodie Sherring - Professional headshot"
                className="w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 rounded-full object-cover shadow-2xl border-4 border-white"
              />
            </motion.div>
            
            <motion.div 
              className="flex-1 flex items-center"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
            >
              <div className="bg-white/80 rounded-xl p-6 border border-stone-200 shadow-lg">
                <p className="text-lg sm:text-xl lg:text-2xl text-stone-800 leading-relaxed text-center md:text-left font-medium">
                  Hi, I'm <span className="text-emerald-800 font-bold">Brodie Sherring</span>. I love building business systems and in recent years, using AI to deliver experiences and outcomes that feel like <i>magic</i>! I've led CRM rollouts, built conversational agents, and redesigned marketing processes, not just for my own business, but for dozens of other clients across e-commerce, B2B, B2C, and retail. <br /><br />I'm not your standard operator. I've got a unique mix of strategic thinking and technical ability that helps me cut through the noise and focus on solving high stakes problems.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}