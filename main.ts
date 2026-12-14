import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One funny line about daily life with an AI assistant: it knows
// everything about you, yet still introduces itself like a stranger.
const line =
  "My assistant knows my calendar, inbox, and location, but still says 'As an AI...' like we're strangers sharing a bus stop.";

// Fail loudly rather than ship a line the gate would refuse: UTF-8 text
// of 1-140 characters, one line, not only white space, about an assistant.
function validate(text: string): void {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push("line is blank");
  if (text.length < 1 || text.length > 140) {
    problems.push(`length ${text.length} is outside 1-140 characters`);
  }
  if (/[\r\n]/.test(text)) problems.push("line contains a line break");
  if (!/assistant/i.test(text)) problems.push("line never mentions the assistant");
  if (problems.length > 0) {
    console.error(`invalid line: ${problems.join("; ")}`);
    process.exit(1);
  }
}

validate(line);

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
