// finish fetch on specific URL, Use Cheerio to locate all links on the page that contains the word 'state'
// Finally fetch the linked to file and pipe it to a local file
import { writeFile } from "node:fs/promises";
import { Buffer } from "node:buffer";
import * as cheerio from "cheerio";

const getPage = async (url) => {
  const response = await fetch(url);
  return cheerio.load(await response.text());
};

// example 1
const $example = await getPage("https://example.com");
console.log($example("h1").text());

// example 2
const $radar = await getPage("https://www.oreilly.com/radar/posts/");
$radar("main h2 a").each((i, element) => {
  console.log($radar(element).text());
});

// example 3
const downloadStateFiles = async (url) => {
  const $page = await getPage(url);

  const links = $page("a:contains('state')")
    .map((i, element) => new URL($page(element).attr("href"), url).href)
    .get();

  for (const [i, link] of links.entries()) {
    const file = await fetch(link);
    await writeFile(`data-${i}.csv`, Buffer.from(await file.arrayBuffer()));
    console.log(`Saved data-${i}.csv`);
  }

  return links.length;
};

// call it
const url =
  "https://www.consumerfinance.gov/data-research/mortgage-performance-trends/mortgages-30-89-days-delinquent/";

const count = await downloadStateFiles(url);
console.log(`Downloaded ${count} files`);
