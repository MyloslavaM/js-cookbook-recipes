import { program } from "commander";
import puppeteer from "puppeteer";
import process from "node:process";

program
  .version("0.0.1")
  .option("-s, --source <website>", "Source website")
  .option("-f, --file <filename>", "Filename")
  .parse(process.argv);

const { source, file } = program.opts();
console.log("capturing screenshot...");
const browser = await puppeteer.launch();

try {
  const page = await browser.newPage();
  await page.goto(source);
  await page.screenshot({ path: file });
  console.log(`captured screenshot at ${file}`);
} finally {
  await browser.close();
}
