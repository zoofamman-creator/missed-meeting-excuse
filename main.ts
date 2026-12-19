import { mkdirSync, writeFileSync } from "node:fs";

// Final excuse: blame the company's own security training; punchline last, one sentence, <= 20 words.
const excuse =
  "Our security training works: I reported your meeting invite as phishing, and IT quarantined it before I could attend.";

const words = excuse.trim().split(/\s+/).length;
if (words > 20 || excuse.length > 150) throw new Error(`excuse too long: ${words} words`);

// /output is where the grader collects entry.txt; OUTPUT_DIR lets it run locally.
const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, excuse, "utf8");
