export const concatArray = (str, array) => {
  return array.map((element) => `${str} ${element}`);
};

export const splitArray = (str, array) => {
  return array.map((element) => {
    return element.substring(str.length + 1);
  });
};
