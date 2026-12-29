import PenStrike from "./PenStrike";

export default function NameRow({
  letters,
  cancelled,
  revealedUpTo,
  nameIndex = 0,
}: {
  letters: string[];
  cancelled: Set<number>;
  revealedUpTo: number;
  nameIndex?: number;
}) {
  const pairs = [...cancelled];
  return (
    <div className="letter-row">
      {letters.map((ch, i) => {
        // Each pair reveals name1 first, then name2.
        const crossed = cancelled.has(i) && pairs.indexOf(i) * 2 + nameIndex <= revealedUpTo;
        return (
          <span key={i} className={crossed ? "crossed" : undefined}>
            {ch}
            {crossed && <PenStrike />}
          </span>
        );
      })}
    </div>
  );
}
