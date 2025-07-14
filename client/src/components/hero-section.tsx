import { motion } from "framer-motion";
import headshotImage from "@assets/brodie_headshot_1752422572148.jpeg";

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-[#F5F2EA] relative overflow-hidden">
      {/* Navigation */}
      <motion.nav 
        className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-white rounded-full px-8 py-4 shadow-lg">
          <div className="flex space-x-8 text-sm font-medium text-gray-800">
            <span className="cursor-pointer hover:text-[#5A8068] transition-colors">WORKS</span>
            <span className="cursor-pointer hover:text-[#5A8068] transition-colors">ABOUT</span>
            <span className="cursor-pointer hover:text-[#5A8068] transition-colors">TESTIMONIAL</span>
            <span className="cursor-pointer hover:text-[#5A8068] transition-colors">CONTACT</span>
          </div>
        </div>
      </motion.nav>

      {/* Social Links */}
      <motion.div 
        className="absolute top-8 right-8 z-20 hidden md:block"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="text-right text-xs font-medium text-gray-600 space-y-1">
          <div className="cursor-pointer hover:text-[#5A8068] transition-colors">LINKEDIN</div>
          <div className="cursor-pointer hover:text-[#5A8068] transition-colors">TWITTER</div>
          <div className="cursor-pointer hover:text-[#5A8068] transition-colors">GITHUB</div>
        </div>
      </motion.div>

      {/* Main Content Container */}
      <div className="relative h-screen flex items-center justify-center">
        
        {/* Background Typography */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            className="text-[#5A8068] font-black text-[12vw] md:text-[180px] lg:text-[220px] leading-none tracking-tighter opacity-80"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.8, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          >
            <div className="text-center">
              <div>AI &</div>
              <div>AUTOMATION</div>
            </div>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div 
          className="relative z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
        >
          <img 
            src={headshotImage}
            alt="Brodie Sherring - Professional headshot"
            className="w-64 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[480px] object-cover object-center"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)"
            }}
          />
        </motion.div>

        {/* Intro Text - Top */}
        <motion.div 
          className="absolute top-1/4 left-8 md:left-16 lg:left-24 z-15"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
        >
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">
            HI THERE, I'M BRODIE
          </h1>
        </motion.div>

        {/* Description - Right */}
        <motion.div 
          className="absolute bottom-1/4 right-8 md:right-16 lg:right-24 max-w-xs z-15"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 1 }}
        >
          <p className="text-xs md:text-sm text-gray-700 leading-relaxed font-medium uppercase tracking-wide">
            I AM A SYSTEMS THINKER WHO LOVES SOLVING MESSY, REAL-WORLD PROBLEMS. 
            OVER A DECADE IN RETAIL AND E-COMM, I'VE BLENDED AI, AUTOMATION AND DATA 
            TO BUILD TOOLS THAT CUT OUT THE BUSYWORK.
          </p>
        </motion.div>

        {/* Code Symbol */}
        <motion.div 
          className="absolute bottom-1/3 right-1/4 z-15 hidden lg:block"
          initial={{ opacity: 0, rotate: -45 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 1.2 }}
        >
          <div className="text-6xl font-bold text-[#5A8068] opacity-70">
            &lt;/&gt;
          </div>
        </motion.div>

        {/* Name/Brand - Top Left */}
        <motion.div 
          className="absolute top-8 left-8 z-20"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 italic">
            Brodie
          </h2>
        </motion.div>
      </div>
    </section>
  );
}