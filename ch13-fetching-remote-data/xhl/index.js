// You application needs to request data while supporting older browser
import process from "node:process";
import XMLHttpRequest from "xhr2";

const apiKey = process.env.API_KEY;
if (!apiKey) {
  throw new Error(
    "Missing API_KEY. Run with: node --env-file=.env ch13-fetching-remote-data/index.js",
  );
}
const url = `https://api.nasa.gov/neo/rest/v1/feed/today?api_key=${apiKey}`;

const request = new XMLHttpRequest();
request.open("GET", url);
request.send();

request.onload = () => {
  if (request.status >= 200 && request.status < 400) {
    // successful request log the returned JSON data
    const data = JSON.parse(request.response);
    console.log(data);
  } else {
    // server error
    // example: INTERNAL SERVER ERROR: 500 ERROR
    console.log(`${request.statusText}: ${request.status} error`);
  }
};

// request error
request.onerror = () => console.log(request.statusText);
