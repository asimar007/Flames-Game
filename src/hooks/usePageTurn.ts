import { useLayoutEffect, useRef, useState } from "react";
import { playPageTurn } from "../utils/audio";

const timing = { duration: 800, fill: "both" } as const;

function animateTurn(
  page: HTMLElement,
  sheet: HTMLElement,
  back: HTMLElement,
  shading: HTMLElement,
  startHeight: number,
) {
  const { width, height: endHeight } = page.getBoundingClientRect();
  const clips: Keyframe[] = [];
  const folds: Keyframe[] = [];
  const shadows: Keyframe[] = [];
  const sizes: Keyframe[] = [];

  // Sample a diagonal fold lifted from the lower right. The browser interpolates
  // the keyframes so the game never needs a React render per animation frame.
  const samples = 48;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const progress = t * t * (3 - 2 * t);
    // The rules and results can wrap to different heights on narrow screens.
    const height = startHeight + progress * (endHeight - startHeight);
    sizes.push({ height: `${height}px`, minHeight: "0px" });
    const lift = Math.sin(Math.PI * progress);
    const center = width * (1 - progress);
    const tilt = width * lift * (0.4 - 0.24 * progress);
    const top = center + tilt;
    const bottom = center - tilt;
    clips.push({ clipPath: `polygon(0 0, ${top}px 0, ${bottom}px 100%, 0 100%)` });

    // Reflect the paper across the crease, compressing the raised part along
    // the fold normal as the sheet tilts toward the viewer.
    const angle = Math.atan2(2 * tilt, height);
    const scale = 0.94 - 0.34 * lift;
    const crease = `translateX(${top}px) rotate(${angle}rad)`;
    folds.push({
      transform: `${crease} scaleX(${-scale}) rotate(${-angle}rad) translateX(${-top}px)`,
    });
    shadows.push({
      transform: `${crease} scaleX(${0.3 + lift})`,
      opacity: Math.min(1, lift * 4),
    });
  }

  const animations = [
    sheet.animate(clips, timing),
    back.animate(folds, timing),
    shading.animate(shadows, timing),
  ];
  if (startHeight !== endHeight) animations.push(page.animate(sizes, timing));
  return animations;
}

export function usePageTurn() {
  const workspaceRef = useRef<HTMLDivElement>(null);
  const [outgoing, setOutgoing] = useState<{
    front: HTMLDivElement;
    height: number;
  } | null>(null);

  function turnPage(changePage: () => void) {
    if (outgoing) return;
    const page = workspaceRef.current?.querySelector<HTMLDivElement>(".notebook");
    if (page?.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Preserve the current handwriting without mounting a second game or
      // replaying the result's sound and confetti.
      const copy = page.cloneNode(true) as HTMLDivElement;
      copy.querySelector(".binding")?.remove();
      copy.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
      setOutgoing({ front: copy, height: page.getBoundingClientRect().height });
      playPageTurn();
    }
    // Keep audio unlocking in the original click/keyboard event.
    changePage();
  }

  useLayoutEffect(() => {
    const workspace = workspaceRef.current;
    const page = workspace?.querySelector<HTMLElement>(".notebook");
    if (!workspace || !page) return;
    if (!outgoing) {
      page.querySelector("input")?.focus({ preventScroll: true });
      return;
    }

    const layer = document.createElement("div");
    layer.className = "page-turn";
    layer.setAttribute("aria-hidden", "true");
    const sheet = document.createElement("div");
    sheet.className = "turn-sheet";
    const back = outgoing.front.cloneNode(true) as HTMLDivElement;
    back.classList.add("turn-back");
    const shading = document.createElement("div");
    shading.className = "turn-shading";
    sheet.append(outgoing.front, back);
    layer.append(sheet, shading);
    workspace.append(layer);

    const animations = animateTurn(page, sheet, back, shading, outgoing.height);
    animations[0].onfinish = animations[0].oncancel = () => setOutgoing(null);
    return () => {
      for (const animation of animations) {
        animation.onfinish = animation.oncancel = null;
        animation.cancel();
      }
      layer.remove();
    };
  }, [outgoing]);

  return { workspaceRef, turnPage, turning: outgoing !== null };
}
