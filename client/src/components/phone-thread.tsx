import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PhoneThreadProps {
  images: Array<{ url: string; alt: string }>;
  caption?: string;
}

export default function PhoneThread({ images, caption }: PhoneThreadProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      if (el.scrollTop > 8) setInteracted(true);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-center gap-8 lg:gap-10">
      <div
        className="phone-thread-frame relative mx-auto lg:mx-0 flex-shrink-0"
        style={{
          aspectRatio: "9 / 18.5",
        }}
      >
        {/* Soft warm glow behind the device */}
        <div
          aria-hidden
          className="absolute -inset-8 -z-10 rounded-[3rem] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgba(201,169,110,0.18), transparent 65%)",
            filter: "blur(28px)",
          }}
        />

        {/* Device frame */}
        <div
          className="relative w-full h-full rounded-[2.5rem] p-[6px]"
          style={{
            background:
              "linear-gradient(160deg, var(--ink) 0%, var(--ink-soft) 100%)",
            boxShadow:
              "0 30px 60px -20px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.04) inset, 0 1px 0 rgba(255,255,255,0.06) inset",
          }}
        >
          {/* Inner screen */}
          <div
            className="relative w-full h-full rounded-[2.1rem] overflow-hidden"
            style={{ background: "var(--cream-soft)" }}
          >
            {/* Status bar / dynamic island */}
            <div className="absolute top-0 left-0 right-0 z-20 h-7 flex items-center justify-center pointer-events-none">
              <div
                className="w-[88px] h-[22px] rounded-full mt-1.5"
                style={{ background: "var(--ink)" }}
              />
            </div>

            {/* Top fade */}
            <div
              aria-hidden
              className="absolute top-0 left-0 right-0 h-10 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, var(--cream-soft) 30%, transparent)",
              }}
            />

            {/* Bottom fade */}
            <div
              aria-hidden
              className="absolute bottom-0 left-0 right-0 h-10 z-10 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, var(--cream-soft) 30%, transparent)",
              }}
            />

            {/* Scrollable thread */}
            <div
              ref={scrollRef}
              className="phone-thread-scroll absolute inset-0 overflow-y-auto"
              style={{
                WebkitOverflowScrolling: "touch",
                overscrollBehavior: "contain",
                scrollbarWidth: "none",
              }}
            >
              <div className="flex flex-col">
                {/* Top spacer for status bar */}
                <div className="h-8 flex-shrink-0" />
                {images.map((img, i) => (
                  <img
                    key={img.url + i}
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-auto block select-none"
                    draggable={false}
                    loading="lazy"
                  />
                ))}
                {/* Bottom spacer */}
                <div className="h-8 flex-shrink-0" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <AnimatePresence>
          {!interacted && (
            <motion.div
              key="hint"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none"
            >
              <span
                className="text-[10px] tracking-[0.28em] uppercase"
                style={{ color: "var(--gold)" }}
              >
                Scroll the thread
              </span>
              <motion.span
                aria-hidden
                style={{ color: "var(--gold)" }}
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                ↓
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stage caption — below on mobile, beside on lg+ */}
      {caption && (
        <div className="lg:max-w-[180px] text-center lg:text-left mt-2 lg:mt-0">
          <span
            className="text-[10px] tracking-[0.28em] uppercase block mb-3"
            style={{ color: "var(--gold)" }}
          >
            The flow
          </span>
          <p className="text-[13px] sm:text-sm leading-relaxed text-ink-soft">
            {caption}
          </p>
        </div>
      )}
    </div>
  );
}
