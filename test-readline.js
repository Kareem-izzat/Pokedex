import { createInterface } from "readline";

const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
});

console.log("Starting");

rl.on("line", (line) => {
    console.log(`Got line: ${line}`);
    if (line === "exit") {
        rl.close();
    }
});

rl.on("close", () => {
    console.log("Closed");
});

console.log("Ready");
