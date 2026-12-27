// One-line excuse, delivered by the alarm clock itself.
// Runtime: Node 22 or newer, built-in modules only, no network access.
// Output contract: entry.txt inside MAKEFUN_OUTPUT_DIR (fallback /output),
// containing a single line whose length stays within 160 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "In my defense, I rang perfectly — then you, asleep, negotiated a nine-minute snooze treaty and I signed it without reading.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("the excuse must not be empty");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("the excuse must stay on one line");
  }
  if (text.length > 160) {
    throw new Error(`the excuse is ${text.length} characters; the limit is 160`);
  }
}

validate(excuse);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${excuse}\n`, "utf8");

console.log(excuse);
console.log(`characters: ${excuse.length}/160`);
