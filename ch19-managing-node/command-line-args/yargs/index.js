import yargs from "yargs";
import { hideBin } from "yargs/helpers";

const { argv } = yargs(hideBin(process.argv));

console.log(argv);

if (argv.food === "pizza") {
  console.log("mmm");
}
