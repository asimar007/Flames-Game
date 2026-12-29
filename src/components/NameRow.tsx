import PenStrike from "./PenStrike";
import WrittenLetter from "./WrittenLetter";

export default function NameRow({
  letters,
  cancelled,
  revealedUpTo,
  nameIndex = 0,
  startIndex = 0,
  letterDuration = 0,
}: {
  letters: string[];
  cancelled: Set<number>;
  revealedUpTo: number;
  nameIndex?: number;
  startIndex?: number;
  letterDuration?: number;
}) {
  const pairs = [...cancelled];
  return (
    <div className="letter-row">
      {letters.map((ch, i) => {
        // Each pair reveals name1 first, then name2.
        const crossed = cancelled.has(i) && pairs.indexOf(i) * 2 + nameIndex <= revealedUpTo;
        return (
          <span key={i} className={crossed ? "crossed" : undefined}>
            <WrittenLetter letter={ch} index={startIndex + i} duration={letterDuration} />
            {crossed && <PenStrike />}
          </span>
        );
      })}
    </div>
  );
}
