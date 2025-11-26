const app = require("./app");

const PORT = process.env.PORT || 4000;

app
  .listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Fast Quote API listening on port ${PORT}`);
  })
  .on("error", (err) => {
    // eslint-disable-next-line no-console
    console.error("Failed to start server", err);
    process.exit(1);
  });

process.on("unhandledRejection", (reason) => {
  // eslint-disable-next-line no-console
  console.error("Unhandled promise rejection", reason);
});

process.on("uncaughtException", (err) => {
  // eslint-disable-next-line no-console
  console.error("Uncaught exception", err);
  process.exit(1);
});
