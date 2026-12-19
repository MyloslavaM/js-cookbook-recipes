import { execFile } from "node:child_process";
import { promisify } from "node:util";

const { stdout } = await promisify(execFile)("ls", ["-la"]);
console.log(stdout);
