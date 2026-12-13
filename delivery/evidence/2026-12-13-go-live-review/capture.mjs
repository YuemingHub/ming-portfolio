import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const BASE = "http://127.0.0.1:4180";
const OUT = new URL("./screens/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const ROUTES = [
  ["home", "/ming/"],
  ["ecosystem", "/ming/ecosystem"],
  ["spaces", "/ming/spaces"],
  ["institution", "/ming/institution"],
  ["expert-and-research", "/ming/expert-and-research"],
  ["agent-space", "/ming/agent-space"],
  ["evidence", "/ming/evidence"],
  ["cooperation", "/ming/cooperation"],
];
const WIDTHS = [1440, 1024, 768, 390];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  for (const [name, path] of ROUTES) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    if (overflow) console.log(`OVERFLOW ${width} ${path}`);
    await page.screenshot({ path: join(OUT, `${width}-${name}.png`), fullPage: true });
  }
  await page.close();
}
await browser.close();
console.log("done");