import { readFile, writeFile } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import App from "../src/App";

const file = "dist/index.html";
const html = await readFile(file, "utf8");
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error("Missing game root in the Vite build");

const notebook = renderToString(<App />);
await writeFile(file, html.replace(root, () => `<div id="root">${notebook}</div>`));
