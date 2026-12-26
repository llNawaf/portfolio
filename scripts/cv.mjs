/**
 * npm run cv: prints scripts/cv/cv.html to public/files/Nawaf-Almatrafi-CV.pdf with the Chrome already on this
 * computer, then reads that PDF back to make the page the viewer shows (src/assets/cv/page.png, src/content/cv-page.json).
 * To publish a PDF made elsewhere, put it in public/files under the same name and run: npm run cv -- --keep-pdf
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const pdf = "public/files/Nawaf-Almatrafi-CV.pdf";
const work = mkdtempSync(join(tmpdir(), "cv-"));

try {
  if (!process.argv.includes("--keep-pdf")) {
    const chrome = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium"].find((p) => p && existsSync(p));
    if (!chrome) throw new Error("Chrome was not found. Set CHROME_PATH to its program file.");
    mkdirSync("public/files", { recursive: true });
    execFileSync(chrome, ["--headless=new", `--user-data-dir=${join(work, "profile")}`, "--no-first-run", "--no-pdf-header-footer", `--print-to-pdf=${resolve(pdf)}`, pathToFileURL(resolve("scripts/cv/cv.html")).href], { stdio: "ignore", timeout: 60_000 });
  }
  mkdirSync("src/assets/cv", { recursive: true });
  execFileSync("swift", ["scripts/cv/page.swift", pdf, "src/assets/cv/page.png", "src/content/cv-page.json"], { stdio: ["ignore", "inherit", "inherit"] });
  for (const file of [pdf, "src/assets/cv/page.png"]) console.log(`${file}  ${Math.round(statSync(file).size / 1024)} KB`);
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
