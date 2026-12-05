import { mkdir, writeFile } from "node:fs/promises";

const prediction = "By 31 December 2027, AI agents will transact at least $1 trillion in Bitcoin, making BTC the first machine-native reserve asset.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", prediction, "utf8");
