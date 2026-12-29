import { useState, useEffect } from "react";
import { getMatchedPairs, getFlamesElimination, toLetters, type MatchData } from "../utils/flamesLogic";
import {
  unlockAudio,
  preloadAudio,
  playScratch,
  playTick,
  playEliminate,
} from "../utils/audio";
import { FLAMES, type ResultLetter } from "../constants";

export type Phase = "input" | "writingNames" | "matching" | "counting" | "writingFlames" | "eliminating" | "result";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Drives the game phases: input, matching, counting, eliminating, result.
export function useFlamesGame(turning = false) {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [phase, setPhase] = useState<Phase>("input");
  const [matchData, setMatchData] = useState<MatchData | null>(null);
  const [matchRevealIdx, setMatchRevealIdx] = useState(-1);
  const [elimOrder, setElimOrder] = useState<number[]>([]);
  const [elimRevealIdx, setElimRevealIdx] = useState(-1);
  const [elimHighlight, setElimHighlight] = useState(-1);
  const [finalIdx, setFinalIdx] = useState(-1);
  const [resultLetter, setResultLetter] = useState<ResultLetter | null>(null);

  const canPlay = toLetters(name1).length > 0 && toLetters(name2).length > 0;
  const writingNames = phase === "writingNames";
  const writingFlames = phase === "writingFlames";
  // Allow a short pen lift between names and cap the wait for long names.
  const units = writingNames && matchData
    ? matchData.lettersA.length + matchData.lettersB.length + 1
    : FLAMES.length;
  const letterDuration = writingNames || writingFlames ? Math.min(160, 2000 / units) : 0;

  const eliminatedSet = new Set(
    elimRevealIdx >= 0 ? elimOrder.slice(0, elimRevealIdx + 1) : [],
  );

  // ResultSection's cleanup stops the music when it unmounts on phase change.
  const resetGame = () => {
    setName1("");
    setName2("");
    setPhase("input");
    setMatchData(null);
    setMatchRevealIdx(-1);
    setElimOrder([]);
    setElimRevealIdx(-1);
    setElimHighlight(-1);
    setFinalIdx(-1);
    setResultLetter(null);
  };

  const startGame = () => {
    unlockAudio();
    if (!canPlay) return;
    setMatchData(getMatchedPairs(name1, name2));
    setMatchRevealIdx(-1);
    setPhase(prefersReducedMotion() ? "matching" : "writingNames");
  };

  useEffect(() => {
    if (turning || !letterDuration) return;
    const next = writingNames ? "matching" : "eliminating";
    const timer = setTimeout(() => setPhase(next), units * letterDuration);
    return () => clearTimeout(timer);
  }, [turning, letterDuration, units, writingNames]);

  // Reveal matched letter pairs one by one.
  useEffect(() => {
    if (turning || phase !== "matching" || !matchData) return;
    let cancelled = false;
    const total = matchData.cancelledA.size;

    if (total === 0) {
      const t = setTimeout(() => { if (!cancelled) setPhase("counting"); }, 600);
      return () => { cancelled = true; clearTimeout(t); };
    }

    // Two sub-steps per pair: cross the name1 letter, then the name2 letter.
    const totalSteps = total * 2;
    let idx = 0;
    let t: ReturnType<typeof setTimeout>;
    function next() {
      if (cancelled) return;
      if (idx >= totalSteps) {
        t = setTimeout(() => { if (!cancelled) setPhase("counting"); }, 800);
        return;
      }
      setMatchRevealIdx(idx);
      playScratch();
      idx++;
      t = setTimeout(next, 500);
    }
    t = setTimeout(next, 400);
    return () => { cancelled = true; clearTimeout(t); };
  }, [turning, phase, matchData]);

  // Hold on the remaining count, then set up the elimination.
  useEffect(() => {
    if (phase !== "counting" || !matchData) return;
    let cancelled = false;
    const t = setTimeout(() => {
      if (cancelled) return;
      const remaining = matchData.remainingCount;
      const { order, finalIdx: fi } = getFlamesElimination(remaining);
      setElimOrder(order);
      setFinalIdx(fi);
      const letter = FLAMES[fi] as ResultLetter;
      setResultLetter(letter);
      preloadAudio(letter);
      setElimRevealIdx(-1);
      setPhase(prefersReducedMotion() ? "eliminating" : "writingFlames");
    }, 800);
    return () => { cancelled = true; clearTimeout(t); };
  }, [phase, matchData]);

  // Animate the FLAMES elimination: count off, strike, repeat.
  useEffect(() => {
    if (phase !== "eliminating" || !matchData) return;
    let cancelled = false;
    const remaining = matchData.remainingCount;
    let elimStep = 0;
    const alive = [0, 1, 2, 3, 4, 5];
    let countIdx = 0;
    let t: ReturnType<typeof setTimeout>;

    function eliminateNext() {
      if (cancelled) return;
      if (elimStep >= elimOrder.length) {
        setElimHighlight(-1);
        t = setTimeout(() => { if (!cancelled) setPhase("result"); }, 500);
        return;
      }
      let subCount = 0;
      function countTick() {
        if (cancelled) return;
        if (subCount >= remaining) {
          // Strike what the tested logic picked; the next count starts in its slot.
          const p = alive.indexOf(elimOrder[elimStep]);
          setElimRevealIdx(elimStep);
          playEliminate();
          setElimHighlight(-1);
          alive.splice(p, 1);
          elimStep++;
          countIdx = alive.length ? p % alive.length : 0;
          t = setTimeout(eliminateNext, 450);
          return;
        }
        setElimHighlight(alive[countIdx % alive.length]);
        playTick();
        subCount++;
        countIdx++;
        t = setTimeout(countTick, 90);
      }
      countTick();
    }
    t = setTimeout(eliminateNext, 300);
    return () => { cancelled = true; clearTimeout(t); };
  }, [phase, elimOrder, matchData]);

  return {
    name1,
    name2,
    setName1,
    setName2,
    phase,
    letterDuration,
    matchData,
    matchRevealIdx,
    elimHighlight,
    eliminatedSet,
    finalIdx,
    resultLetter,
    canPlay,
    startGame,
    resetGame,
  };
}
