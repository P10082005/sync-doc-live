require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const morgan = require("morgan");
const { Server } = require("socket.io");
const documentsRouter = require("./routes/documents");
const apiKeyMiddleware = require("./middleware/apiKey");
const apiLimiter = require("./middleware/rateLimit");
const errorHandler = require("./middleware/errorHandler");
const socketHandler = require("./socket/socket");
const { sanitizeContent } = require("./services/sanitize");

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed by CORS"));
  },
  allowedHeaders: ["Content-Type", "x-api-key"],
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev", { skip: (req) => req.path === "/health" }));
app.use(apiLimiter);

app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime(), timestamp: new Date().toISOString() });
});

// The original database routes remain available at /documents.  /api/documents
// is the browser-facing namespace used by the integrated React application.
app.use("/documents", apiKeyMiddleware, documentsRouter);
app.use("/api/documents", apiKeyMiddleware, documentsRouter);

app.post("/api/export/html", (req, res) => {
  const content = sanitizeContent(req.body.content || "");
  res.type("html").attachment("syncdoc.html").send(content);
});

app.use(errorHandler);

const server = http.createServer(app);
const io = new Server(server, { cors: corsOptions });
socketHandler(io);

module.exports = { app, server };
