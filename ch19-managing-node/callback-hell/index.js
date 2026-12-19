import fs from "fs";
import { promisify } from "node:util";
import {
  readFile as readFileNative,
  appendFile as appendFileNative,
} from "node:fs/promises";

// util.promisify converts a callback-style
// function ((err, result) => {}) into a function
// that returns a Promise, so you can use await

const readFile = promisify(fs.readFile);
const appendFile = promisify(fs.appendFile);

const readAppend = async (originalFile, secondaryFile) => {
  const fileData = await readFile(originalFile);
  await appendFile(secondaryFile, fileData);
  console.log(
    `The data from ${originalFile} was appended to ${secondaryFile}!`,
  );
};

readAppend("./files/main.txt", "./files/secondary.txt");

// native file system promises
const readAppendNative = async (originalFile, secondaryFile) => {
  const fileData = await readFileNative(originalFile);
  await appendFileNative(secondaryFile, fileData);
  console.log(
    `The data from ${originalFile} was appended to ${secondaryFile}!`,
  );
};

readAppendNative("./files/main.txt", "./files/tertiary.txt");
