import { motion } from "framer-motion";
import headshotImage from "@assets/brodie_headshot_1752422572148.jpeg";

export default function HeroSection() {
  return (
    <section className="py-8 sm:py-12 lg:py-16 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.h1 
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-8 leading-tight text-apple-dark text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          AI & Automation for Real
          <span className="block text-blue-500">Business Impact</span>
        </motion.h1>
        
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 lg:gap-12">
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            <img 
              src={headshotImage}
              alt="Brodie Sherring - Professional headshot"
              className="w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full object-cover shadow-lg"
            />
          </motion.div>
          
          <motion.p 
            className="text-lg sm:text-xl lg:text-2xl text-apple-gray leading-relaxed flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          >I'm Brodie Sherring, a systems thinker who loves solving messy, real-world problems. Over a decade in retail and e-comm, I've blended AI, automation and data to build tools that cut out the busywork and keep brands moving forward.</motion.p>
        </div>
      </div>
    </section>
  );
}