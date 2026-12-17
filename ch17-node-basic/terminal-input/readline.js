import process from "node:process";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question(`What's your name?`, (answer) => {
  console.log(`Hello ${answer}`);
  rl.close();
});
