async function getData() {
  const response = await fetch("http://localhost:8080/data", {
    credentials: "include",
  });
  const data = await response.json();
  console.log(data);
}
getData();

// http response
// Access-Control-Allow-Origin: https://your-frontend-domain.com
// Access-Control-Allow-Credentials: true
