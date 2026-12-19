import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile); // 1. make the function
const { stdout } = await run("identify", ["-verbose", "osprey.jpg"]); // 2. call it

console.log(stdout);
