const serverless = require("serverless-http");
const app = require("../../app");

// Netlify will route requests like /.netlify/functions/api/*
module.exports.handler = serverless(app, {
  // Keep original path after the function name.
  // e.g. /.netlify/functions/api/allbatch -> /allbatch
  // serverless-http handles this well by default.
});
