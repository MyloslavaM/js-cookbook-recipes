import process from "node:process";

const apiKey = process.env.API_KEY;
if (!apiKey) {
  throw new Error(
    "Missing API_KEY. Run with: node --env-file=.env ch13-fetching-remote-data/index.js"
  );
}

// Using NASA NeoWs endpoint (planetary/apod currently returns 503 on NASA's side)
const url = `https://api.nasa.gov/neo/rest/v1/feed/today?api_key=${apiKey}`;

//basic example
async function fetchRequest() {
  const response = await fetch(url);
  if (!response.ok) {
    console.log(`Request failed: ${response.status} ${response.statusText}`);
    return;
  }
  const data = await response.json();
  console.log(data);
}

// error handling
async function fetchRequestWithError() {
  try {
    const response = await fetch(url);
    if (response.status >= 200 && response.status < 400) {
      const data = await response.json();
      console.log(data);
    } else {
      //Handle server error
      // example: INTERNAL SERVER ERROR: 500 error
      console.log(`${response.statusText}: ${response.status} error`);
    }
  } catch (error) {
    console.log(error);
  }
}

// Demonstrate options
async function fetchRequestOptions() {
  const response = await fetch(url, {
    method: "GET",
    mode: "cors",
    credentials: "omit",
    redirect: "follow",
    referrerPolicy: "no-referrer",
  });
  // log response to demonstrate the full response
  console.log(response);
  if (!response.ok) {
    console.log(`Request failed: ${response.status} ${response.statusText}`);
    return;
  }
  const data = await response.json();
  console.log(data);
}

fetchRequest();
fetchRequestWithError();
fetchRequestOptions();
