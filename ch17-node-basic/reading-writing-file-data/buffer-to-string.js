import fs from "fs";

fs.readFile("main.txt", (err, data) => {
  if (err) throw err;
  const str = data.toString;
  console.log(str);
});
