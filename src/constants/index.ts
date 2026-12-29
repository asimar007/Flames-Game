export const FLAMES = "FLAMES";

// One entry per FLAMES letter.
export interface Result {
  name: string;
  emoji: string | null;
  positive: boolean;
  confetti: string[];
}

export type ResultLetter = "F" | "L" | "A" | "M" | "E" | "S";

export const RESULTS: Record<ResultLetter, Result> = {
  F: { name: "Friends", emoji: ":)", positive: false, confetti: ["👫", "🤝", "😄", "🎉", "🫂"] },
  L: { name: "Love", emoji: "♡ ♡ ♡", positive: true, confetti: ["❤️", "💕", "💘", "💝", "😍"] },
  A: { name: "Affection", emoji: "♡ ♡ ♡", positive: true, confetti: ["🥰", "💗", "🌸", "💞", "😘"] },
  M: { name: "Marriage", emoji: "♡ ♡ ♡", positive: true, confetti: ["💍", "💒", "👰", "🎊", "🥂"] },
  E: { name: "Enemy", emoji: ":(", positive: false, confetti: ["😤", "💢", "⚡", "🔥", "😡"] },
  S: { name: "Siblings", emoji: null, positive: false, confetti: ["😂", "😂", "😂", "😂", "🙃"] },
};
