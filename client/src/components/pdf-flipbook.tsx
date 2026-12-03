import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Maximize2,
  Minimize2,
} from "lucide-react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

interface PdfFlipBookProps {
  url: string;
  title: string;
}

export default function PdfFlipBook({ url, title }: PdfFlipBookProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [width, setWidth] = useState<number>(0);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  // Reset state when the URL changes
  useEffect(() => {
    setPage(1);
    setLoading(true);
    setNumPages(0);
  }, [url]);

  // Track container width so PDF scales fluidly
  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? 0;
      setWidth(Math.max(280, Math.floor(w)));
    });
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  const goPrev = useCallback(
    () => setPage((p) => Math.max(1, p - 1)),
    [],
  );
  const goNext = useCallback(
    () => setPage((p) => Math.min(numPages || 1, p + 1)),
    [numPages],
  );

  // Keyboard nav (when fullscreen)
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen, goPrev, goNext]);

  // Lock body scroll while fullscreen
  useEffect(() => {
    if (!fullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [fullscreen]);

  const onLoadSuccess = ({ numPages: n }: { numPages: number }) => {
    setNumPages(n);
    setLoading(false);
  };

  const Header = (
    <div className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 border-b border-line">
      <div className="flex items-center gap-2 min-w-0">
        <FileText className="w-4 h-4 text-gold flex-shrink-0" />
        <span className="text-xs sm:text-sm font-medium text-ink truncate">
          {title}
        </span>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button
          onClick={() => setFullscreen((v) => !v)}
          className="hidden sm:inline-flex items-center gap-1.5 min-w-[44px] min-h-[44px] justify-center px-2.5 rounded-full text-[11px] font-medium transition-opacity hover:opacity-80"
          style={{
            border: "1px solid var(--line)",
            color: "var(--text-primary)",
            background: "var(--surface-raised)",
          }}
          aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          {fullscreen ? (
            <Minimize2 className="w-3 h-3" />
          ) : (
            <Maximize2 className="w-3 h-3" />
          )}
        </button>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-w-[44px] min-h-[44px] justify-center px-2.5 rounded-full text-[11px] font-medium transition-opacity hover:opacity-80"
          style={{
            border: "1px solid var(--line)",
            color: "var(--text-primary)",
            background: "var(--surface-raised)",
          }}
          aria-label="Open in new tab"
        >
          <ExternalLink className="w-3 h-3" />
        </a>
        <a
          href={url}
          download
          className="inline-flex items-center gap-1.5 min-w-[44px] min-h-[44px] justify-center px-2.5 rounded-full text-[11px] font-medium hover:opacity-90"
          style={{ background: "var(--gold)", color: "var(--cream-soft)" }}
          aria-label="Download PDF"
        >
          <Download className="w-3 h-3" />
        </a>
      </div>
    </div>
  );

  const Pager = (
    <div
      className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 border-t border-line"
      style={{ background: "var(--surface)" }}
    >
      <button
        onClick={goPrev}
        disabled={page <= 1}
        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full text-xs font-medium transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-80"
        style={{
          border: "1px solid var(--line)",
          color: "var(--text-primary)",
          background: "var(--surface-raised)",
        }}
        aria-label="Previous page"
      >
        <ChevronLeft className="w-3.5 h-3.5" />
        Prev
      </button>
      <div className="flex items-center gap-2 text-xs text-ink-muted">
        <span className="font-display text-ink text-base leading-none">
          {page}
        </span>
        <span>/</span>
        <span>{numPages || "…"}</span>
      </div>
      <button
        onClick={goNext}
        disabled={!numPages || page >= numPages}
        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full text-xs font-medium transition-opacity disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-80"
        style={{
          border: "1px solid var(--line)",
          color: "var(--text-primary)",
          background: "var(--surface-raised)",
        }}
        aria-label="Next page"
      >
        Next
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  const stage = (
    <div
      ref={wrapRef}
      className="relative flex items-center justify-center w-full overflow-auto"
      style={{
        background: "var(--cream-deep)",
        minHeight: fullscreen ? "calc(100vh - 130px)" : 320,
        padding: fullscreen ? "1.5rem" : "0.75rem",
      }}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Loader2 className="w-6 h-6 text-gold animate-spin" />
        </div>
      )}
      <Document
        file={url}
        onLoadSuccess={onLoadSuccess}
        onLoadError={() => setLoading(false)}
        loading={null}
        error={
          <div className="text-center text-ink-muted text-sm p-8">
            Couldn't load the PDF.{" "}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline"
            >
              Open it in a new tab
            </a>
            .
          </div>
        }
      >
        {width > 0 && (
          <Page
            pageNumber={page}
            width={Math.min(width - 24, fullscreen ? 1100 : 900)}
            renderAnnotationLayer={false}
            renderTextLayer
            loading={null}
          />
        )}
      </Document>
    </div>
  );

  if (fullscreen) {
    return (
      <div
        className="fixed inset-0 z-[100] flex flex-col"
        style={{ background: "var(--page-bg)" }}
      >
        {Header}
        {stage}
        {Pager}
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl overflow-hidden flex flex-col shadow-sm"
      style={{ background: "var(--surface)", border: "1px solid var(--line)" }}
    >
      {Header}
      {stage}
      {Pager}
    </div>
  );
}
