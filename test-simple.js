import * as readlinePromises from "readline/promises";

const rl = readlinePromises.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("Starting");
console.error("DEBUG: Starting for-await");

for await (const line of rl) {
  console.error(`DEBUG: Got line: ${line}`);
  console.log(`You said: ${line}`);
  if (line === "exit") {
    break;
  }
}

console.error("DEBUG: Loop ended");
console.log("Goodbye!");
