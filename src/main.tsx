import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Analytics } from "@vercel/analytics/react";

const root = document.getElementById("root")!;
const game = (
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>
);

// Production ships the first page as HTML. The dev server starts with an empty root.
if (root.hasChildNodes()) hydrateRoot(root, game);
else createRoot(root).render(game);
