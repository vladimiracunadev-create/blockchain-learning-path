// Dibuja los diagramas Mermaid como SVG durante el build, con un Chrome/Edge del
// sistema. Las páginas salen ya dibujadas: no dependen de JavaScript ni de que
// el visor sepa cargar módulos. Un diagrama inválido hace fallar el build.

import { existsSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

function findBrowser() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) return process.env.PUPPETEER_EXECUTABLE_PATH;
  const candidates = [
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome", "/usr/bin/chromium-browser", "/usr/bin/chromium",
  ];
  return candidates.find((p) => existsSync(p)) || null;
}

/** Recibe el código de cada diagrama y devuelve un Map código → SVG. */
export async function renderMermaid(root, codes) {
  const unique = [...new Set(codes)];
  const svgs = new Map();
  if (!unique.length) return svgs;
  const executablePath = findBrowser();
  if (!executablePath) throw new Error("No se encontró Chrome/Edge. Define PUPPETEER_EXECUTABLE_PATH.");

  // La página temporal vive en la raíz para importar Mermaid desde node_modules.
  const html = join(root, `.mermaid-render-${process.pid}.html`);
  writeFileSync(html, `<!doctype html><meta charset="utf-8"><body><script type="module">
import mermaid from "./node_modules/mermaid/dist/mermaid.esm.min.mjs";
mermaid.initialize({ startOnLoad: false, theme: "default", securityLevel: "strict" });
window.mermaid = mermaid;
</script></body>`, "utf8");

  const puppeteer = (await import("puppeteer-core")).default;
  const browser = await puppeteer.launch({
    executablePath,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--allow-file-access-from-files"],
  });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(html).href, { waitUntil: "load", timeout: 120000 });
    await page.waitForFunction("Boolean(window.mermaid)", { timeout: 120000 });
    for (const [index, code] of unique.entries()) {
      try {
        svgs.set(code, await page.evaluate(
          async (id, source) => (await globalThis.mermaid.render(id, source)).svg,
          `diagrama-${index + 1}`, code,
        ));
      } catch (error) {
        throw new Error(`Diagrama Mermaid inválido: ${error.message}\n${code}`, { cause: error });
      }
    }
  } finally {
    await browser.close();
    rmSync(html, { force: true });
  }
  return svgs;
}
