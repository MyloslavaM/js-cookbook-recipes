export default {
  mode: "production",
  entry: {
    index: "./src/index.js",
    secondary: "./src/secondary.js",
  },
  output: {
    filename: "[name].bundle.js",
  },
};
