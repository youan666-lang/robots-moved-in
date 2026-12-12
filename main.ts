// The Robots Moved In: One-Line Joke Contest — one single-line joke about
// robots quietly taking over everyday life.
// The program writes the joke to /output/entry.txt.
// The gate wants 1-240 characters of UTF-8 text, not only white space.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const joke =
  "The robots took over so politely that I now ask the vacuum for permission to make a mess in my own kitchen.";

function countChars(text: string): number {
  return [...text].length;
}

// One line about the quiet takeover: a named household robot, a small
// domestic surrender, and the reversal that the human now asks permission.
function isJoke(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 240) return false;
  if (text.trim().length === 0) return false;
  if (text.trim() !== text) return false;
  if (text.includes("\n")) return false;
  if (!/robots/i.test(text)) return false;
  if (!/vacuum/i.test(text)) return false;
  if (!/permission/i.test(text)) return false;
  if (!/my own kitchen/i.test(text)) return false;
  // The joke is the politeness: no shouting, no exclamation marks.
  if (/!/.test(text)) return false;
  // The takeover is domestic, not apocalyptic: no war words.
  if (/war|destroy|kill/i.test(text)) return false;
  return true;
}

function main(): void {
  if (!isJoke(joke)) {
    throw new Error(
      `joke must be 1-240 characters on one line, got ${countChars(joke)} chars: ${JSON.stringify(joke)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, joke, { encoding: "utf8", mode: 0o644 });
}

main();
