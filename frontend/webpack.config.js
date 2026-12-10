const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require("path");

module.exports = {
  mode: "development",
  entry: "./src/app/poulet-mayonnaise.js",
  output: {
    path: path.resolve(__dirname, "./dist"),
    filename: "bundle.js",
  },
  plugins: [new HtmlWebpackPlugin({ template: "./src/index.html" })],
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  devServer: {
    allowedHosts: "all",
    host: "0.0.0.0",
    static: {
      directory: path.resolve(__dirname, "./dist"),
    },
    open: false,
    hot: true,
    port: 9000,
  },
};
