import { FLAMES } from "../constants";
import type { Phase } from "../hooks/useFlamesGame";
import PenStrike from "./PenStrike";
import WrittenLetter from "./WrittenLetter";

// The six FLAMES letters: highlights the counting position, circles the survivor.
export default function FlamesRow({
  eliminatedSet,
  currentHighlight,
  finalIdx,
  phase,
  letterDuration = 0,
}: {
  eliminatedSet: Set<number>;
  currentHighlight: number;
  finalIdx: number;
  phase: Phase;
  letterDuration?: number;
}) {
  return (
    <div className="letter-row flames">
      {[...FLAMES].map((ch, i) => {
        const isEliminated = eliminatedSet.has(i);
        const isHighlight = currentHighlight === i && !isEliminated;
        const isFinal = phase === "result" && finalIdx === i;

        return (
          <span
            key={i}
            className={isEliminated ? "crossed" : isHighlight ? "highlight" : undefined}
          >
            <WrittenLetter letter={ch} index={i} duration={letterDuration} />
            {isEliminated && <PenStrike />}
            {isFinal && (
              <svg viewBox="0 0 50 56" aria-hidden="true" fill="none">
                <path d="M36 6C12-7-8 32 9 48c20 19 51-24 30-40-6-5-14-5-19-1"/>
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}
