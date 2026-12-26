// Sends each golden.csv line to the local Worker once and prints the answer and tokens.
// It does not score or price the run: you do that yourself.
import { readFileSync } from "node:fs";

const rows = readFileSync(new URL("./golden.csv", import.meta.url), "utf8").trim().split(/\r?\n/).slice(1);
let input = 0;
let output = 0;
for (const row of rows) {
  const line = row.slice(1, row.lastIndexOf('"'));
  const res = await fetch("http://localhost:8798/", { method: "POST", body: JSON.stringify({ line }) });
  const { model, answer, usage } = await res.json();
  input += usage.prompt_tokens;
  output += usage.completion_tokens;
  console.log(`${line}\n  model answer: ${answer}  (input ${usage.prompt_tokens}, output ${usage.completion_tokens} tokens, ${model})`);
}
console.log(`\nTotal input tokens: ${input}\nTotal output tokens: ${output}`);
