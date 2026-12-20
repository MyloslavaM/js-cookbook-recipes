const getPeople = async () => {
  try {
    const response = await fetch("https://remote.mcp.pipedream.net/v2");
    const json = await response.json();
    console.log(json);
  } catch (error) {
    console.log(error);
  }
};

getPeople();
