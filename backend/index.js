const mongoose = require("mongoose");
const connectDB = require("./db");
const { server } = require("./server");

const port = Number(process.env.PORT || 4000);

async function start() {
  await connectDB();
  server.listen(port, () => console.log(`SyncDoc API listening on port ${port}`));
}

async function shutdown() {
  try {
    await new Promise((resolve, reject) => server.close((err) => (err ? reject(err) : resolve())));
    await mongoose.connection.close();
  } finally {
    process.exit(0);
  }
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
start().catch((error) => {
  console.error("Unable to start SyncDoc API:", error.message);
  process.exit(1);
});
