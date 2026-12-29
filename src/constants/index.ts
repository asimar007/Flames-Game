export const FLAMES = "FLAMES";

// One entry per FLAMES letter.
interface Result {
  name: string;
  emoji: string | null;
  confetti: string[];
}

export type ResultLetter = "F" | "L" | "A" | "M" | "E" | "S";

export const RESULTS: Record<ResultLetter, Result> = {
  F: { name: "Friends", emoji: ":)", confetti: ["👫", "🤝", "😄", "🎉", "🫂"] },
  L: { name: "Love", emoji: "♡ ♡ ♡", confetti: ["❤️", "💕", "💘", "💝", "😍"] },
  A: { name: "Affection", emoji: "♡ ♡ ♡", confetti: ["🥰", "💗", "🌸", "💞", "😘"] },
  M: { name: "Marriage", emoji: "♡ ♡ ♡", confetti: ["💍", "💒", "👰", "🎊", "🥂"] },
  E: { name: "Enemy", emoji: ":(", confetti: ["😤", "💢", "⚡", "🔥", "😡"] },
  S: { name: "Siblings", emoji: null, confetti: ["😂", "😂", "😂", "😂", "🙃"] },
};
