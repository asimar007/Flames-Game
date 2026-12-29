import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Analytics } from "@vercel/analytics/react";

async function renderGame() {
  // Decode the preloaded handwriting before laying out the notebook. A stalled
  // font request should never keep the game from opening.
  if (document.fonts) {
    const fonts = [400, 500, 600, 700].map(weight => document.fonts.load(`${weight} 1em Caveat`));
    await Promise.race([
      Promise.allSettled(fonts),
      new Promise(resolve => setTimeout(resolve, 2000)),
    ]);
  }

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
      <Analytics />
    </StrictMode>,
  );
}

void renderGame();
