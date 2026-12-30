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
    <section className="guide" aria-label="FLAMES game guide">
      <div aria-live="polite">
        <div data-inactive={view !== "example"}>
          <h2>Example</h2>
          <Example />
        </div>
        <div className="instructions" data-inactive={view !== "rules"}>
          <h2>How to play</h2>
          <ol className="rules">
            <li>Cross out each pair of shared letters.</li>
            <li>Count the letters left over.</li>
            <li>Count around FLAMES by that number. Cross out the letter you land on. Repeat until one is left.</li>
          </ol>
          <details>
            <summary>How does the count work?</summary>
            <p>
              FLAMES is a school notebook game you play with two names. Each
              letter can cancel just one matching letter in the other name.
              Ignore spaces and punctuation.
            </p>
            <p>
              Romeo and Juliet share one E. Cross out both E’s and you have
              four letters plus five, so the count is nine. Start at F and
              count around FLAMES. The ninth letter is A. Cross it out, then
              start the next count at M, skipping crossed-out letters.
            </p>
            <p>
              Keep going until one letter remains. For Romeo and Juliet it’s
              E for Enemy. If all the letters in the names cancel out, this
              game gives you S for Siblings. It’s just for fun!
            </p>
          </details>
        </div>
        <div data-inactive={view !== "key"}>
          <h2>Letter meanings</h2>
          <LetterKey />
        </div>
      </div>
      <div className="guide-links">
        <button onClick={() => setView(view === "rules" ? "example" : "rules")}>
          {view === "rules" ? "See example" : "How to play"} <Arrow />
        </button>
        <button className="key-toggle" onClick={() => setView(view === "key" ? "example" : "key")}>
          {view === "key" ? "See example" : "Letter meanings"}
        </button>
      </div>
      {view !== "rules" && <PaperPlane />}
    </section>
  );
}
