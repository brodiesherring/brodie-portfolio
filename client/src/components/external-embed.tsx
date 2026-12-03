import { ExternalLink, Play } from "lucide-react";

// Third-party iframes (YouTube, Loom, Miro) are blocked inside a Claude
// artifact's sandbox. In the artifact build (VITE_ARTIFACT=true) we show a
// link card instead; on any normal host the real embed renders.
const IS_ARTIFACT = import.meta.env.VITE_ARTIFACT === "true";

type Provider = "youtube" | "loom" | "miro";

function providerOf(src: string): Provider {
  if (src.includes("loom.com")) return "loom";
  if (src.includes("miro.com")) return "miro";
  return "youtube";
}

function publicUrl(src: string, provider: Provider): string {
  try {
    const u = new URL(src);
    if (provider === "youtube") {
      const id = u.pathname.split("/").pop();
      return `https://www.youtube.com/watch?v=${id}`;
    }
    if (provider === "loom") {
      return `https://www.loom.com/share/${u.pathname.split("/").pop()}`;
    }
    const m = u.pathname.match(/live-embed\/([^/]+)/);
    return m ? `https://miro.com/app/board/${m[1]}/` : src;
  } catch {
    return src;
  }
}

const LABELS: Record<Provider, string> = {
  youtube: "Watch the demo on YouTube",
  loom: "Watch the Loom walkthrough",
  miro: "Open the Miro board",
};

interface Props {
  src: string;
  title: string;
  className?: string;
  allow?: string;
  posterUrl?: string;
}

export default function ExternalEmbed({ src, title, className, allow, posterUrl }: Props) {
  if (!IS_ARTIFACT) {
    return (
      <iframe
        src={src}
        className={className ?? "w-full h-full"}
        style={{ border: 0 }}
        allow={allow}
        allowFullScreen
        title={title}
      />
    );
  }

  const provider = providerOf(src);
  return (
    <a
      href={publicUrl(src, provider)}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex w-full h-full items-center justify-center overflow-hidden"
      style={{ background: "var(--color-paper-3)" }}
      aria-label={`${LABELS[provider]}: ${title}`}
    >
      {posterUrl && (
        <img
          src={posterUrl}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-40 transition-opacity duration-300 group-hover:opacity-55"
        />
      )}
      <span
        className="relative inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium"
        style={{ background: "var(--color-accent)", color: "var(--color-accent-ink)" }}
      >
        {provider === "miro" ? <ExternalLink className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        {LABELS[provider]}
      </span>
    </a>
  );
}
