// Entrypoint for the make.fun judged-artifact harness: writes the
// entry text (the main.mjs JSON cleanup program beside this file) to
// /output/entry.txt, where the gate and judge read it. The judged
// text is therefore byte-for-byte the program that was tested.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry = readFileSync(new URL("./main.mjs", import.meta.url), "utf8");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
