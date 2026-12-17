import fs from "fs";

const buf = "I am going to write this text to a file";
fs.writeFile("main2.txt", buf, (err) => {
  if (err) throw err;
  console.log("wrote text to file");
});
