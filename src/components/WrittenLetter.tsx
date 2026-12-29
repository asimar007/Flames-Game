import { useId } from "react";

// Pen paths traced over the uppercase Caveat glyphs in a 100 × 100 em square.
// A mask reveals the original ink, including its uneven edges and line weight.
const strokes: Record<string, string[]> = {
  A: ["M31 87 Q66 14 73 18 Q80 19 72 85", "M36 61 L75 52"],
  B: ["M60 17 L34 80", "M51 21 C89 10 86 47 46 54 C102 39 68 104 38 83"],
  C: ["M73 44 C98 -9 44 23 41 68 Q41 100 79 71"],
  D: ["M57 14 Q43 47 34 89", "M39 17 C111 6 87 100 26 85"],
  E: ["M86 18 Q35 18 42 52 Q23 101 83 69", "M42 55 L81 45"],
  F: ["M66 14 Q48 43 38 86", "M42 25 L94 20", "M49 52 L84 49"],
  G: ["M85 29 C62 -10 32 67 43 83 C62 94 97 45 57 52"],
  H: ["M60 10 Q41 47 32 91", "M94 14 L69 90", "M42 52 L86 49"],
  I: ["M50 26 L93 20", "M74 19 L50 88", "M31 82 L77 81"],
  J: ["M54 20 L77 16 Q46 109 27 96"],
  K: ["M61 14 Q43 48 35 89", "M95 18 L49 52 Q57 79 80 86"],
  L: ["M70 12 Q7 108 79 77"],
  M: ["M19 89 L55 20 Q60 20 48 76 Q52 82 91 18 L80 90"],
  N: ["M30 93 Q57 -6 60 42 Q65 110 76 69 L92 8"],
  O: ["M57 25 C28 51 35 108 65 72 C94 37 82 2 53 33"],
  P: ["M65 16 L37 92", "M50 22 C93 6 103 57 37 61"],
  Q: ["M70 19 C40 25 29 101 56 84 C79 66 96 12 65 20", "M52 62 L72 97"],
  R: ["M66 16 L33 91", "M49 22 C85 5 109 40 47 58 Q58 78 83 91"],
  S: ["M80 39 C119 -14 7 39 59 62 C91 80 54 98 36 73"],
  T: ["M41 26 Q71 20 96 25", "M72 19 L48 90"],
  U: ["M64 13 Q23 111 68 75 Q84 59 90 14"],
  V: ["M54 12 Q42 112 60 73 L94 11"],
  W: ["M44 14 Q14 146 73 21 Q47 147 104 15"],
  X: ["M53 13 Q58 67 82 88", "M91 15 Q89 31 29 90"],
  Y: ["M51 12 Q50 51 59 57 L95 17", "M60 49 L48 91"],
  Z: ["M45 21 Q107 13 74 41 L32 85 L85 82"],
};

export default function WrittenLetter({ letter, index, duration }: {
  letter: string;
  index: number;
  duration: number;
}) {
  const id = useId();
  const paths = strokes[letter];
  if (!duration || !paths) return letter;

  const strokeTime = duration / paths.length;
  return (
    <>
      <svg className="pen-mask" width="0" height="0" aria-hidden="true">
        <mask id={id} maskContentUnits="objectBoundingBox">
          <g transform="scale(.01)" stroke="white" strokeWidth="24" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {paths.map((path, i) => (
              <path
                key={path}
                d={path}
                pathLength="1"
                style={{
                  animationDuration: `${strokeTime}ms`,
                  animationDelay: `${index * duration + i * strokeTime}ms`,
                }}
              />
            ))}
          </g>
        </mask>
      </svg>
      <i className="written-letter" style={{ maskImage: `url(#${id})` }}>{letter}</i>
    </>
  );
}
