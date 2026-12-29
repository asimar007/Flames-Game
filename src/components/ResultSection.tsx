import { useEffect } from "react";
import { RESULTS, type ResultLetter } from "../constants";
import { fireConfetti } from "../utils/confetti";
import { globalAudio } from "../utils/audio";

export default function ResultSection({
  letter,
  name1,
  name2,
}: {
  letter: ResultLetter;
  name1: string;
  name2: string;
}) {
  useEffect(() => {
    if (globalAudio) {
      globalAudio.src = `/Audio/${letter}.mp3`;
      globalAudio.volume = 0.7;
      globalAudio.play().catch(() => {});
    }

    let stopConfetti = () => {};
    const t = setTimeout(() => (stopConfetti = fireConfetti(letter)), 400);

    return () => {
      clearTimeout(t);
      stopConfetti();
      if (globalAudio) {
        globalAudio.pause();
        globalAudio.currentTime = 0;
      }
    };
  }, [letter]);
  const { name: label, emoji, positive } = RESULTS[letter];

  return (
    <div className="mt-2 pl-4 animate-[inkFadeIn_0.6s_ease_both]">
      <div
        className="mb-1"
        style={{
          fontSize: 18,
          color: "rgba(40, 50, 80, 0.5)",
        }}
      >
        Answer:
      </div>

      <div className="flex items-baseline gap-1.5 flex-wrap">
        <span
          className="text-xl"
          style={{ color: "var(--color-ink)" }}
        >
          {name1}
        </span>
        <span
          className="text-base"
          style={{ color: "var(--color-muted)" }}
        >
          &amp;
        </span>
        <span
          className="text-xl"
          style={{ color: "var(--color-ink)" }}
        >
          {name2}
        </span>
        <span
          className="text-base"
          style={{ color: "var(--color-muted)" }}
        >
          =
        </span>
        <span
          style={{
            fontSize: "var(--fs-flames-final)",
            fontWeight: 700,
            color: "var(--color-red)",
            textDecoration: "underline",
            textDecorationStyle: "wavy",
            textDecorationColor: "rgba(200, 50, 50, 0.3)",
            textUnderlineOffset: 4,
          }}
        >
          {label}
        </span>
      </div>

      {emoji && (
        <div
          className="mt-2 text-xl"
          style={{ letterSpacing: positive ? 4 : 0 }}
        >
          {emoji}
        </div>
      )}
    </div>
  );
}
