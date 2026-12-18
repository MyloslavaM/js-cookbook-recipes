export const concatArray = (str, array) => {
  if (!Array.isArray(array)) {
    return false;
  }

  if (array.length === 0) {
    return false;
  }
  if (typeof str !== "string") {
    return false;
  }
  return array.map((element) => {
    return `${str} ${element}`;
  });
};

export const splitArray = (str, array) => {
  if (typeof str !== "string") {
    return false;
  }
  if (!Array.isArray(array)) {
    return false;
  }
  if (array.length === 0) {
    return false;
  }
  return array.map((element) => {
    return element.substring(str.length + 1);
  });
};
