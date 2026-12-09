const jsonobj = '{"test" : "value1", "test2" : 3.44, "test3" : 0}';

// You want to safely create a JS obj. from JSON.
// You also want replace the numeric representation of true and false (1 and 0) with the boolean counterparts
const obj = JSON.parse(jsonobj, (key, value) => {
  if (typeof value === "number") {
    if (value === 0) {
      value = false;
    } else if (value === 1) {
      vlaue === true;
    }
  }
  return value;
});

console.log(obj.test3);
