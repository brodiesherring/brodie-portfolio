import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import headshotImage from "@assets/Brodie-Headshot-2019-SMALL_1752506192116.png";
import ThreeBackground from "./three-background";

export default function HeroSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{ paddingTop: "80px" }}
    >
      {/* 3D animated background */}
      <ThreeBackground />

      {/* Radial glow blobs */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "20%",
          left: "10%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(0,245,255,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "15%",
          right: "8%",
          width: "420px",
          height: "420px",
          background: "radial-gradient(circle, rgba(147,51,234,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        {/* Badge */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border border-cyan-400/25 text-cyan-400 bg-cyan-400/5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            AI & Automation Specialist
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="font-display text-center text-5xl sm:text-6xl lg:text-8xl leading-none mb-6 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <span className="block text-white">Building things that</span>
          <span className="block text-gradient-cyan mt-1">feel like magic.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          className="text-center text-white/40 text-base sm:text-lg max-w-xl mx-auto mb-16 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          CRM systems · Conversational AI · Marketing Automation
        </motion.p>

        {/* Bio card */}
        <motion.div
          className="glass rounded-3xl p-1 max-w-4xl mx-auto"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.5 }}
        >
          <div
            className="rounded-[22px] p-8 md:p-10 lg:p-12"
            style={{ background: "rgba(255,255,255,0.02)" }}
          >
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              {/* Photo */}
              <motion.div
                className="flex-shrink-0 relative"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                {/* Glow ring */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "conic-gradient(from 0deg, #00f5ff, #9333ea, #fbbf24, #00f5ff)",
                    padding: "2px",
                    borderRadius: "50%",
                  }}
                />
                <div
                  className="relative rounded-full overflow-hidden"
                  style={{
                    width: "160px",
                    height: "160px",
                    border: "3px solid transparent",
                    backgroundImage:
                      "linear-gradient(#0a0c12, #0a0c12), conic-gradient(from 0deg, #00f5ff, #9333ea, #fbbf24, #00f5ff)",
                    backgroundOrigin: "border-box",
                    backgroundClip: "padding-box, border-box",
                  }}
                >
                  <img
                    src={headshotImage}
                    alt="Brodie Sherring"
                    className="w-full h-full object-cover rounded-full"
                    style={{ margin: "-3px" }}
                  />
                </div>
              </motion.div>

              {/* Text */}
              <motion.div
                className="flex-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <h2 className="font-display text-2xl md:text-3xl text-white mb-4">
                  Hi, I'm{" "}
                  <span className="text-gradient-cyan">Brodie Sherring</span>.
                </h2>
                <p className="text-white/65 leading-relaxed text-base md:text-lg mb-4">
                  I love building business systems and in recent years, using AI to deliver
                  experiences and outcomes that feel like <em className="text-white/90 not-italic">magic</em>! I've
                  led CRM rollouts, built conversational agents, and redesigned marketing
                  processes — not just for my own business, but for dozens of clients across
                  e-commerce, B2B, B2C, and retail.
                </p>
                <p className="text-white/55 leading-relaxed text-base md:text-lg">
                  I'm not your standard operator. I've got a unique mix of strategic thinking
                  and technical ability that helps me cut through the noise and focus on solving
                  high-stakes problems.
                </p>

                {/* Stat pills */}
                <div className="flex flex-wrap gap-3 mt-6">
                  {[
                    { val: "50+", label: "Clients" },
                    { val: "5+", label: "Years" },
                    { val: "AI-first", label: "Approach" },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                      style={{
                        background: "rgba(0, 245, 255, 0.06)",
                        border: "1px solid rgba(0, 245, 255, 0.15)",
                      }}
                    >
                      <span className="text-cyan-400 font-semibold">{s.val}</span>
                      <span className="text-white/40">{s.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          className="flex flex-col items-center mt-12 gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <span className="text-white/25 text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/25 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
