import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import headshotImage from "@assets/headshot_brodie_1777736431387.png";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Scroll-driven transforms (window scroll within the hero)
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 800], reduce ? [0, 0] : [0, -120]);
  const imageScale = useTransform(scrollY, [0, 800], reduce ? [1, 1] : [1, 1.06]);
  const contentY = useTransform(scrollY, [0, 600], reduce ? [0, 0] : [0, -40]);
  const cueOpacity = useTransform(scrollY, [0, 200], [1, 0]);

  // Mouse-driven 3D tilt on the portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 80,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 80,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen overflow-hidden"
      style={{ paddingTop: "80px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient warm glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "5%",
            width: "520px",
            height: "520px",
            background:
              "radial-gradient(circle, rgba(201,169,110,0.10) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            right: "5%",
            width: "440px",
            height: "440px",
            background:
              "radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="grid lg:grid-cols-[1.05fr_1fr] min-h-[calc(100vh-80px)] relative z-10">
        {/* Left: Text */}
        <motion.div
          className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-12 lg:py-20 order-2 lg:order-1"
          style={{ y: contentY }}
        >
          <motion.span
            className="text-[10px] sm:text-[11px] tracking-[0.32em] uppercase mb-8 sm:mb-10 inline-flex items-center gap-3 self-start"
            style={{ color: "var(--gold)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span
              className="w-8 h-px"
              style={{ background: "var(--gold)" }}
            />
            AI &amp; Automation
          </motion.span>

          <motion.h1
            className="font-display leading-[1.05] tracking-tight mb-8 text-ink"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.35 }}
          >
            <span className="block text-[clamp(2.6rem,5.5vw,4.8rem)] font-medium">
              Building the things
            </span>
            <span className="block text-[clamp(2.6rem,5.5vw,4.8rem)] font-light italic text-gradient-gold">
              you've been meaning
            </span>
            <span className="block text-[clamp(2.6rem,5.5vw,4.8rem)] font-medium">
              to build.
            </span>
          </motion.h1>

          <motion.p
            className="text-sm sm:text-base leading-relaxed max-w-xl mb-5 text-gold font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            Email platform rollouts, conversational agents, marketing systems rebuilt from scratch. For my business and dozens of others.
          </motion.p>

          <motion.p
            className="text-base sm:text-lg leading-relaxed max-w-xl mb-5 text-ink-soft"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
          >
            Hi, I'm <span className="text-ink font-medium">Brodie Sherring</span>. I design and build business systems, and these last few years I've been using AI to make them do things that have typically required full teams and expensive setups, and have delivered outputs that feel a bit like magic. I've done it across e-commerce, B2B, B2C and retail.
          </motion.p>

          <motion.p
            className="text-sm sm:text-base leading-relaxed max-w-xl mb-8 text-ink-muted"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
          >
            Most operators either think about strategy or build the systems. I do both. So when there's a hard, high-stakes problem, I can work out what needs to happen and then build the fix myself.
          </motion.p>



        </motion.div>

        {/* Right: Portrait */}
        <motion.div
          className="relative overflow-hidden order-1 lg:order-2 min-h-[60vh] lg:min-h-full"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              y: imageY,
              rotateX,
              rotateY,
              transformPerspective: 1200,
            }}
          >
            <motion.img
              src={headshotImage}
              alt="Brodie Sherring portrait"
              className="w-full h-full object-cover object-center select-none"
              draggable={false}
              style={{ scale: imageScale }}
            />

            {/* Edge fade overlays */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, var(--page-bg) 0%, transparent 22%, transparent 88%, var(--page-bg) 100%)",
                opacity: 0.55,
              }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-40"
              style={{
                background: "linear-gradient(to top, var(--page-bg), transparent)",
              }}
            />
            <div
              className="absolute top-0 left-0 right-0 h-24"
              style={{
                background:
                  "linear-gradient(to bottom, var(--page-bg), transparent)",
              }}
            />

            {/* Subtle gold tint */}
            <div
              className="absolute inset-0 mix-blend-overlay"
              style={{ background: "rgba(201,169,110,0.08)" }}
            />
          </motion.div>

          {/* Frame line */}
          <div
            className="absolute inset-6 sm:inset-8 hidden md:block pointer-events-none rounded-sm"
            style={{ border: "1px solid rgba(201,169,110,0.18)" }}
          />

          {/* Caption tag */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="absolute bottom-8 right-8 text-right hidden sm:block"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-ink-muted block">
              Brodie Sherring
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
        style={{ opacity: cueOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <span
          className="text-[10px] tracking-[0.3em] uppercase"
          style={{ color: "var(--gold)" }}
        >
          Scroll
        </span>
        <motion.div
          className="w-px h-12"
          style={{
            background: "linear-gradient(to bottom, var(--gold), transparent)",
          }}
          animate={reduce ? {} : { scaleY: [1, 0.4, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
