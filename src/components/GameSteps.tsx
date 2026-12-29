import type { Phase } from "../hooks/useFlamesGame";
import type { MatchData } from "../utils/flamesLogic";
import type { ResultLetter } from "../constants";
import NameRow from "./NameRow";
import FlamesRow from "./FlamesRow";
import ResultSection from "./ResultSection";

// All game steps: letter matching, remaining count, elimination, result.
export default function GameSteps({
  phase,
  matchData,
  matchRevealIdx,
  name1,
  name2,
  elimHighlight,
  eliminatedSet,
  finalIdx,
  resultLetter,
}: {
  phase: Phase;
  matchData: MatchData;
  matchRevealIdx: number;
  name1: string;
  name2: string;
  elimHighlight: number;
  eliminatedSet: Set<number>;
  finalIdx: number;
  resultLetter: ResultLetter | null;
}) {
  const showCount =
    phase === "counting" || phase === "eliminating" || phase === "result";
  const showElim = phase === "eliminating" || phase === "result";

  return (
    <div className="steps fade-in" aria-live="polite">
      <h2>Cross out matching letters</h2>
      <NameRow
        letters={matchData.lettersA}
        cancelled={matchData.cancelledA}
        revealedUpTo={
          phase === "matching" ? matchRevealIdx : matchData.cancelledA.size * 2 - 1
        }
        nameIndex={0}
      />
      <NameRow
        letters={matchData.lettersB}
        cancelled={matchData.cancelledB}
        revealedUpTo={
          phase === "matching" ? matchRevealIdx : matchData.cancelledA.size * 2 - 1
        }
        nameIndex={1}
      />

      {showCount && (
        <h2 className="fade-in">
          Letters left <span className="count">= {matchData.remainingCount}</span>
        </h2>
      )}
      {showElim && (
        <div className="fade-in">
          <h2>Count through FLAMES</h2>
          <FlamesRow
            eliminatedSet={eliminatedSet}
            currentHighlight={phase === "eliminating" ? elimHighlight : -1}
            finalIdx={finalIdx}
            phase={phase}
          />
        </div>
      )}
      {phase === "result" && resultLetter && (
        <ResultSection letter={resultLetter} name1={name1} name2={name2} />
      )}
    </div>
  );
}
