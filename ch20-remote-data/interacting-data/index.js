// Full html
fetch("https://oreilly.com")
  .then((res) => res.text())
  .then((html) => console.log(html))
  .catch((error) => console.error(error.message));

// JSON
fetch("https://swapi.co/api/people/1")
  .then((res) => res.json())
  .then((json) => console.log(json))
  .catch((error) => console.error(error.message));

// async/await
async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Request failed:", error.message);
  }
}

await fetchData("https://swapi.dev/api/people/1");
