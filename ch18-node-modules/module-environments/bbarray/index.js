import { concatArray, splitArray } from "./foo.js";

const joined = concatArray("is", ["test", "three"]);
console.log(joined); // [ 'is test', 'is three' ]
console.log(splitArray("is", joined)); // [ 'test', 'three' ]
