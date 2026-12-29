import { FLAMES } from "../constants";
import type { Phase } from "../hooks/useFlamesGame";
import PenStrike from "./PenStrike";

// The six FLAMES letters: highlights the counting position, circles the survivor.
export default function FlamesRow({
  eliminatedSet,
  currentHighlight,
  finalIdx,
  phase,
}: {
  eliminatedSet: Set<number>;
  currentHighlight: number;
  finalIdx: number;
  phase: Phase;
}) {
  return (
    <div className="inline-flex gap-1 py-1 ml-4">
      {[...FLAMES].map((ch, i) => {
        const isEliminated = eliminatedSet.has(i);
        const isHighlight = currentHighlight === i && !isEliminated;
        const isFinal = phase === "result" && finalIdx === i;

        return (
          <span
            key={i}
            className="relative inline-block transition-all duration-200"
            style={{
              fontSize: isFinal ? "var(--fs-flames-final)" : "var(--fs-flames)",
              fontWeight: 700,
              color: isEliminated ? "rgba(200, 50, 50, 0.5)" : "var(--color-ink)",
              letterSpacing: 4,
              lineHeight: 1.4,
              background: isHighlight
                ? "rgba(30, 60, 160, 0.06)"
                : "transparent",
              borderRadius: 4,
              padding: "0 2px",
            }}
          >
            {ch}

            {isEliminated && <PenStrike width={6} height={14} />}

            {isFinal && (
              <svg
                className="absolute pointer-events-none overflow-visible"
                style={{
                  left: -8,
                  top: -6,
                  width: "calc(100% + 16px)",
                  height: "calc(100% + 12px)",
                }}
              >
                <ellipse
                  cx="50%"
                  cy="50%"
                  rx="48%"
                  ry="46%"
                  fill="none"
                  stroke="#c83232"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="animate-[penCircle_0.4s_ease-out_forwards]"
                  style={{ strokeDasharray: 120, strokeDashoffset: 0 }}
                />
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}
