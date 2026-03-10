const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const path = require("path");

const app = express();

/* serve intro page */
app.use(express.static(path.join(__dirname, "_site")));

/* proxy to fullstack repo */
app.use(
  "/app",
  createProxyMiddleware({
    target: "http://localhost:5000", // fullstack backend port
    changeOrigin: true,
    pathRewrite: {
      "^/app": "",
    },
  })
);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
