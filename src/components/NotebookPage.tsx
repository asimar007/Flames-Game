import { useRef, useState, type ReactNode } from "react";
import { setMuted } from "../utils/audio";

// The ruled-paper container: binding holes, margin line, date stamp, save button.
export default function NotebookPage({
  children,
  showSave = false,
  crushName = "",
  isMuted = false,
  setIsMuted = () => {},
}: {
  children: ReactNode;
  showSave?: boolean;
  crushName?: string;
  isMuted?: boolean;
  setIsMuted?: (muted: boolean) => void;
}) {
  const notebookRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [today] = useState(() =>
    new Date().toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
  );

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    setMuted(nextMute);
  };

  async function handleSaveImage() {
    if (!notebookRef.current || saving) return;
    setSaving(true);
    notebookRef.current.classList.add("is-capturing");
    try {
      // Loaded on click: html-to-image v2 is ~300 kB.
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(notebookRef.current, {
        waitForFonts: true, // fonts must load before they can be embedded
        pixelRatio: 2,
        backgroundColor: "#fdf6e3",
        fetchRequestInit: { cache: "no-cache" },
      });
      const link = document.createElement("a");
      link.download = `${crushName ? crushName.toLowerCase() : "flames"}-flames.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to save image", err);
    } finally {
      notebookRef.current?.classList.remove("is-capturing");
      setSaving(false);
    }
  }

  return (
    <div
      ref={notebookRef}
      className="relative w-full max-w-lg"
      style={{
        minHeight: "var(--nb-min-height)",
        background: "#fdf6e3",
        borderRadius: "4px 12px 12px 4px",
        paddingTop: 28,
        paddingBottom: 32,
        paddingLeft: "var(--nb-pl)",
        paddingRight: "var(--nb-pr)",
        boxShadow: `-4px 0 0 #e8dcc8, -8px 0 0 #fdf6e3, -9px 0 0 #e8dcc8, -13px 0 0 #fdf6e3, -14px 0 0 #e8dcc8, 4px 4px 20px rgba(80,60,30,0.25), 0 0 0 1px rgba(80,60,30,0.1)`,
      }}
    >
      {/* Spiral binding holes */}
      <div className="absolute left-5 top-10 bottom-10 w-6 flex flex-col justify-between pointer-events-none z-10">
        {Array.from({ length: 18 }, (_, i) => (
          <div
            key={i}
            className="w-3.5 h-3.5 rounded-full ml-0.5"
            style={{
              background: "#c8b99a",
              border: "1.5px solid rgba(80,60,30,0.2)",
              boxShadow: "inset 0 1px 3px rgba(80,60,30,0.3)",
            }}
          />
        ))}
      </div>

      {/* Ruled lines */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `repeating-linear-gradient(0deg, transparent, transparent 31px, rgba(100,140,200,0.13) 31px, rgba(100,140,200,0.13) 32px)`,
          backgroundPositionY: 28,
        }}
      />

      {/* Red margin line */}
      <div
        className="absolute top-0 bottom-0 pointer-events-none z-0"
        style={{
          left: "var(--nb-margin)",
          width: 1.5,
          background: "rgba(220,80,80,0.28)",
        }}
      />

      {/* Date stamp */}
      <div
        className="absolute top-2 right-4 z-10"
        style={{
          fontSize: 13,
          color: "#2563eb",
        }}
      >
        {today}
      </div>

      {/* Mute Toggle */}
      <button
        onClick={toggleMute}
        className="absolute top-7 right-2 p-3 text-xl opacity-60 hover:opacity-100 transition-opacity focus:outline-none z-30 cursor-pointer hide-on-save"
        style={{ WebkitTapHighlightColor: "transparent" }}
        title={isMuted ? "Unmute sound" : "Mute sound"}
        aria-label={isMuted ? "Unmute sound" : "Mute sound"}
      >
        {isMuted ? "🔇" : "🔊"}
      </button>

      {/* Page content */}
      <div className="relative z-10">{children}</div>

      {/* Built by signature */}
      <div
        className="absolute bottom-3 right-4 z-10 pointer-events-none"
        style={{
          fontSize: 13,
          color: "#2563eb",
          fontStyle: "italic",
          opacity: 0.55,
          fontFamily: "var(--font-hand)",
        }}
      >
        Build by Asim
      </div>

      {/* Absolutely positioned so it never affects notebook height */}
      {showSave && (
        <div
          className="absolute z-10 bottom-5 flex justify-center hide-on-save"
          style={{ left: "var(--nb-pl)", right: "var(--nb-pr)" }}
        >
          <button
            onClick={handleSaveImage}
            disabled={saving}
            className="save-btn rounded-md border border-dashed px-4 py-1.25 italic"
            style={{
              fontSize: 13,
              letterSpacing: "0.03em",
              fontFamily: "var(--font-hand)",
            }}
          >
            {saving ? "saving…" : "save as image"}
          </button>
        </div>
      )}
    </div>
  );
}
