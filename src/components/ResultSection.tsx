import { useEffect } from "react";
import { RESULTS, type ResultLetter } from "../constants";
import { fireConfetti } from "../utils/confetti";
import { getResultAudio } from "../utils/audio";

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
    const globalAudio = getResultAudio();
    globalAudio.src = `/Audio/${letter}.mp3`;
    globalAudio.volume = 0.7;
    globalAudio.play().catch(() => {});

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stopConfetti = () => {};
    const timer = reducedMotion
      ? undefined
      : setTimeout(() => (stopConfetti = fireConfetti(letter)), 400);

    return () => {
      clearTimeout(timer);
      stopConfetti();
      globalAudio.pause();
      globalAudio.currentTime = 0;
    };
  }, [letter]);
  const { name: label, emoji } = RESULTS[letter];

  return (
    <div className="answer fade-in">
      <p>{name1} &amp; {name2}</p>
      <strong>{label}</strong> {emoji && <span aria-hidden="true">{emoji}</span>}
    </div>
  );
}
