import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="py-8 sm:py-12 lg:py-16 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h1 
          className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight text-apple-dark"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Crafting Digital Experiences
          <span className="block text-blue-500">Business Impact</span>
        </motion.h1>
        
        <motion.p 
          className="text-lg sm:text-xl text-apple-gray max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >I'm Brodie Sherring, a systems thinker who loves solving messy, real-world problems. Over a decade in retail and e-comm, I’ve blended AI, automation and data to build tools that cut out the busywork and keep brands moving forward.</motion.p>
      </div>
    </section>
  );
}
