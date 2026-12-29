import { useState } from "react";
import { FLAMES, RESULTS, type ResultLetter } from "../constants";
import { getMatchedPairs, getFlamesElimination } from "../utils/flamesLogic";
import NameRow from "./NameRow";
import FlamesRow from "./FlamesRow";
import { Arrow, PaperPlane } from "./Doodles";

export function LetterKey() {
  return (
    <dl className="letter-key">
      {Object.entries(RESULTS).map(([letter, result]) => (
        <div key={letter}>
          <dt>{letter}</dt>
          <dd>{result.name}</dd>
        </div>
      ))}
    </dl>
  );
}

const example = getMatchedPairs("Romeo", "Juliet");
const { order, finalIdx } = getFlamesElimination(example.remainingCount);
const exampleAnswer = RESULTS[FLAMES[finalIdx] as ResultLetter].name;

function Example() {
  return (
    <div className="example fade-in">
      <div>
        <NameRow letters={example.lettersA} cancelled={example.cancelledA} revealedUpTo={Infinity} />
        <NameRow letters={example.lettersB} cancelled={example.cancelledB} revealedUpTo={Infinity} />
      </div>
      <div>
        <p>{example.remainingCount} letters left</p>
        <FlamesRow eliminatedSet={new Set(order)} currentHighlight={-1} finalIdx={finalIdx} phase="result" />
      </div>
      <p>Romeo &amp; Juliet = <strong>{exampleAnswer}</strong></p>
    </div>
  );
}

export default function DemoPreview() {
  const [view, setView] = useState<"rules" | "example" | "key">("example");

  return (
    <section className="guide" aria-labelledby="guide-title">
      <div aria-live="polite">
        <h2 id="guide-title">
          {view === "rules" ? "How to play" : view === "key" ? "Letter meanings" : "Example"}
        </h2>
        {view === "rules" && (
          <ol className="rules fade-in">
            <li>Cross out shared letters in pairs.</li>
            <li>Count the letters left over.</li>
            <li>Count around FLAMES by that number. Cross out letters until one is left.</li>
          </ol>
        )}
        {view === "example" && <Example />}
        {view === "key" && <LetterKey />}
      </div>
      <div className="guide-links">
        <button onClick={() => setView(view === "rules" ? "example" : "rules")}>
          {view === "rules" ? "See example" : "How to play"} <Arrow />
        </button>
        <button className="key-toggle" onClick={() => setView(view === "key" ? "example" : "key")}>
          {view === "key" ? "See example" : "Letter meanings"}
        </button>
      </div>
      <PaperPlane />
    </section>
  );
}
