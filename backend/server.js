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

const demoUsers = [
  {
    id: "demo-user-1",
    name: "Demo Client",
    email: "demo@syncdoc.com",
    password: "demo123",
    role: "client",
  },
];

const demoTokens = new Map();

function createToken(user) {
  const token = Buffer.from(JSON.stringify({ sub: user.id, email: user.email, issuedAt: Date.now() })).toString("base64");
  demoTokens.set(token, user.id);
  return token;
}

function getUserFromToken(token) {
  if (!token) return null;
  const userId = demoTokens.get(token);
  if (!userId) return null;
  return demoUsers.find((user) => user.id === userId) || null;
}

const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

function isOriginAllowed(origin) {
  if (!origin) return true;
  return allowedOrigins.some((allowed) => {
    if (allowed === "*") return true;
    if (allowed.startsWith("*.")) {
      const suffix = allowed.slice(1);
      return origin.endsWith(suffix);
    }
    return origin === allowed;
  });
}

const corsOptions = {
  origin(origin, callback) {
    if (!origin || isOriginAllowed(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed by CORS"));
  },
  allowedHeaders: ["Content-Type", "x-api-key"],
};

const app = express();
app.disable("x-powered-by");
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev", { skip: (req) => req.path === "/health" }));
app.use(apiLimiter);

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  const user = demoUsers.find((entry) => entry.email === email && entry.password === password);

  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = createToken(user);
  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required" });
  }

  const existing = demoUsers.find((entry) => entry.email === email);
  if (existing) {
    return res.status(409).json({ error: "User already exists" });
  }

  const user = {
    id: `demo-user-${Date.now()}`,
    name,
    email,
    password,
    role: "demo",
  };

  demoUsers.push(user);
  const token = createToken(user);
  res.status(201).json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

app.get("/api/auth/me", (req, res) => {
  const authHeader = req.header("authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "");
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const match = getUserFromToken(token);
  if (!match) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  res.json({
    user: {
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
    },
  });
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
const io = new Server(server, {
  cors: corsOptions,
  pingTimeout: 20000,
  pingInterval: 10000,
});
socketHandler(io);

module.exports = { app, server };
