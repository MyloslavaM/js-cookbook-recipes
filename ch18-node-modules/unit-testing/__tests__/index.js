import { concatArray, splitArray } from "../index.js";

describe("concatArray()", () => {
  test("should return false when not using array", () => {
    expect(concatArray(9, "str")).toBe(false);
  });
  test("Should return false when not using string", () => {
    expect(concatArray(9, ["test", "two"])).toBe(false);
  });
  test("Should return an array with proper args", () => {
    expect(concatArray("is", ["test", "three"])).toStrictEqual([
      "is test",
      "is three",
    ]);
  });
});

describe("splitArray()", () => {
  test("Should return false when not using string", () => {
    expect(splitArray(9, "str")).toBe(false);
  });
  test("Should return false when not using string", () => {
    expect(splitArray(9, ["test", "two"])).toBe(false);
  });
  test("Should return an array with proper args", () => {
    expect(splitArray("is", ["is test", "is three"])).toStrictEqual([
      "test",
      "three",
    ]);
  });
  ``;
});
