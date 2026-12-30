import { useRef, useState, type ReactNode } from "react";
import { Heading, SoundIcon } from "./Doodles";
import { setMuted } from "../utils/audio";

// Write the visitor's local date when the page mounts, not the build date.
function showToday(element: HTMLTimeElement | null) {
  if (!element) return;
  element.textContent = new Date().toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });
}

// The ruled-paper container: binding holes, margin line, date stamp, save button.
export default function NotebookPage({
  children,
  showSave,
  crushName,
  onReset,
}: {
  children: ReactNode;
  showSave: boolean;
  crushName: string;
  onReset: () => void;
}) {
  const notebookRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    setMuted(nextMute);
  };

  async function handleSaveImage() {
    if (!notebookRef.current || saving) return;
    setSaveFailed(false);
    setSaving(true);
    notebookRef.current.classList.add("is-capturing");
    try {
      // Loaded on click: html-to-image v2 is ~300 kB.
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(notebookRef.current, {
        waitForFonts: true, // fonts must load before they can be embedded
        pixelRatio: 2,
        backgroundColor: "#fffdf5",
        fetchRequestInit: { cache: "no-cache" },
      });
      const link = document.createElement("a");
      link.download = `${crushName ? crushName.toLowerCase() : "flames"}-flames.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      setSaveFailed(true);
      console.error("Failed to save image", err);
    } finally {
      notebookRef.current?.classList.remove("is-capturing");
      setSaving(false);
    }
  }

  return (
    <div className="notebook" ref={notebookRef}>
      <div className="binding" aria-hidden="true">
        {Array.from({ length: 19 }, (_, i) => <i key={i} />)}
      </div>
      <div className="page-top">
        <time ref={showToday} />
        <button
          onClick={toggleMute}
          className="sound hide-on-save"
          aria-label={isMuted ? "Unmute sound" : "Mute sound"}
        >
          <SoundIcon muted={isMuted} />
          Sound {isMuted ? "off" : "on"}
        </button>
      </div>
      <Heading />
      {children}
      {showSave && (
        <div className="save hide-on-save">
          <button className="calculate" onClick={() => {
            setSaveFailed(false);
            onReset();
          }}>
            Try again
          </button>
          <button className="download" onClick={handleSaveImage} disabled={saving}>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 2-.3 13m-5-5 5 5 6-5M3 15v6l18-.4V15"/>
            </svg>
            {saving ? "Saving…" : "Save as image"}
          </button>
          {saveFailed && <p role="alert">Couldn’t save the image. Try again.</p>}
        </div>
      )}
      <footer>
        Made by Asim
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinejoin="round">
          <path d="M11 21C6 14-2 6 5 4q4-1 6 6c4-10 14-8 9 0Z"/>
        </svg>
      </footer>
    </div>
  );
}
