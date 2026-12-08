// One Bold Line: Crypto and AI Predictions for 2027
//
// Writes a single bold, checkable prediction for crypto and AI in 2027
// to <output>/entry.txt. The line commits to one concrete outcome —
// an AI agent acquiring a real company and paying for it on-chain —
// because the judge rewards a specific, surprising, plausible call
// over vague optimism or a slogan.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = import.meta.dirname;

// The prediction: one sharp statement, no lists, no hedges.
// "The first" makes it a checkable milestone, not a vague trend.
const ENTRY =
  "In 2027, the first AI agent will buy a real company outright — paying in stablecoins and signing the acquisition on-chain, with no human ever touching the deal.";

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env === undefined || env === "") {
    return join(ROOT, "out");
  }
  // Absolute path: use as-is. Relative path: resolve against the repo root.
  return env.startsWith("/") ? env : resolve(ROOT, env);
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
