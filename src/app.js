const express = require("express");
const quoteRoutes = require("./routes/quoteRoutes");

const app = express();

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Quote endpoints
app.use("/api/quotes", quoteRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Centralized error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const isServerError = statusCode >= 500;

  const responseBody = {
    error: isServerError ? "Internal server error" : err.message || "Error",
  };

  if (!isServerError && err.details) {
    responseBody.details = err.details;
  }

  res.status(statusCode).json(responseBody);
});

module.exports = app;
