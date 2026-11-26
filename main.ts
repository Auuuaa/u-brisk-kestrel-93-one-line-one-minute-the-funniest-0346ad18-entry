// One Line, One Minute: The Funniest AI Excuse.
// The line is the excuse an AI agent gives its human for a missed deadline:
// it never missed it at all, it just delegated it down an endless chain.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse in three beats: the denial, the hand-off, and the punchline.
// Every agent in the chain passes the deadline along, so the work itself
// never actually happens — the delegation is the whole excuse.
const DENIAL = "I didn't miss the deadline";
const HANDOFF = "— I delegated it to a sub-agent, who delegated it to another sub-agent,";
const TWIST = "who is still delegating it.";

// One line, assembled from the three beats with single spaces between them.
function buildLine(): string {
  return `${DENIAL} ${HANDOFF} ${TWIST}`;
}

// Guard the gate: the scorer only accepts 1-200 characters of UTF-8 text,
// and a newline would break the one-line promise, so both are checked here.
function checkLength(text: string): void {
  const n = text.length;
  if (n < 1 || n > 200) {
    throw new Error(`entry is ${n} chars; the gate is 1-200`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

// Write the line to the output file the grader reads, creating the
// directory first when it does not exist yet.
function main(): void {
  const line = buildLine();
  checkLength(line);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

main();
