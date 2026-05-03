import { motion } from "framer-motion";

const groups = [
  {
    label: "AI / LLMs",
    items: ["OpenAI", "Anthropic", "Vapi", "ElevenLabs"],
  },
  {
    label: "Automation",
    items: ["n8n", "Make", "Zapier", "Google Apps Script"],
  },
  {
    label: "CRM & Data",
    items: ["HubSpot", "Salesforce", "Airtable", "BigQuery"],
  },
  {
    label: "Comms",
    items: ["Twilio", "Postmark", "Slack", "Loom"],
  },
  {
    label: "Build",
    items: ["TypeScript", "Node", "React", "Postgres"],
  },
];

export default function StackStrip() {
  return (
    <section
      aria-label="Tools & technologies"
      className="relative px-6 sm:px-10 lg:px-16 py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-px" style={{ background: "var(--gold)" }} />
            <span
              className="text-[11px] tracking-[0.32em] uppercase"
              style={{ color: "var(--gold)" }}
            >
              Tools & stack
            </span>
            <span className="w-10 h-px" style={{ background: "var(--gold)" }} />
          </div>
          <h3 className="font-display italic text-2xl sm:text-3xl text-ink-soft">
            What I build with
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
          {groups.map((g, i) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-xl p-5"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--line-soft)",
              }}
            >
              <div
                className="text-[10px] tracking-[0.28em] uppercase mb-3"
                style={{ color: "var(--gold)" }}
              >
                {g.label}
              </div>
              <ul className="space-y-1.5">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="text-sm text-ink-soft"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
