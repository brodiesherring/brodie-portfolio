import { motion } from "framer-motion";
import {
  PhoneCall,
  MessagesSquare,
  Workflow,
  Map,
  Database,
  Compass,
} from "lucide-react";

const services = [
  {
    icon: PhoneCall,
    title: "AI Voice Agents",
    body: "24/7 voice agents that answer calls, take bookings, and log every conversation — production-grade, not demoware.",
  },
  {
    icon: MessagesSquare,
    title: "Conversational AI",
    body: "Lead qualification, nurture and booking flows over SMS, web chat and CRM — built right into your stack.",
  },
  {
    icon: Workflow,
    title: "AI Workflows",
    body: "Repeatable AI pipelines for content, research and ops — designed so creative teams keep their craft while moving 10× faster.",
  },
  {
    icon: Database,
    title: "CRM & Lifecycle",
    body: "CRM rollouts, segmentation, lifecycle email & SMS — wired into a single source of truth so you can actually report on it.",
  },
  {
    icon: Map,
    title: "Customer Journey Design",
    body: "Persona maps, end-to-end journeys and automation roadmaps that align marketing, sales and ops on one plan.",
  },
  {
    icon: Compass,
    title: "Fractional AI Lead",
    body: "Embedded with your team to choose the right bets, build the first systems, and hand them off cleanly when they're ready.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative px-6 sm:px-10 lg:px-16 py-24 sm:py-32"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 sm:mb-20 max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-px" style={{ background: "var(--gold)" }} />
            <span
              className="text-[11px] tracking-[0.32em] uppercase"
              style={{ color: "var(--gold)" }}
            >
              How I can help
            </span>
          </div>
          <h2 className="font-display text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[1] tracking-tight text-ink">
            <span className="font-medium">Six things I do,</span>{" "}
            <span className="font-light italic text-gradient-gold">
              really well.
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
                className="group relative p-7 sm:p-8 rounded-2xl transition-colors"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--line-soft)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: "var(--cream-deep)",
                    border: "1px solid var(--line-soft)",
                  }}
                >
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display text-2xl text-ink mb-3 leading-tight">
                  {s.title}
                </h3>
                <p className="text-[15px] sm:text-sm leading-relaxed text-ink-soft">
                  {s.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
