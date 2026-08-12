require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");
const morgan = require("morgan");
const bcrypt = require("bcryptjs");
const { Server } = require("socket.io");
const documentsRouter = require("./routes/documents");
const teamRouter = require("./routes/team");
const authMiddleware = require("./middleware/auth");
const apiKeyMiddleware = require("./middleware/apiKey");
const apiLimiter = require("./middleware/rateLimit");
const errorHandler = require("./middleware/errorHandler");
const socketHandler = require("./socket/socket");
const { sanitizeContent } = require("./services/sanitize");
const User = require("./models/User");

function createToken(user) {
  return Buffer.from(JSON.stringify({ sub: user._id.toString(), email: user.email, issuedAt: Date.now() })).toString("base64");
}

async function getUserFromToken(token) {
  if (!token) return null;
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString("utf8"));
    if (!decoded || !decoded.sub) return null;
    return User.findById(decoded.sub).lean();
  } catch {
    return null;
  }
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

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || user.status !== "active") {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const validPassword = user.password ? await bcrypt.compare(password, user.password) : false;
  if (!validPassword) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = createToken(user);
  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are required" });
  }

  const existing = await User.findOne({ email: email.toLowerCase().trim() });
  if (existing) {
    return res.status(409).json({ error: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    role: "Owner",
    status: "active",
    teamId: `team-${Date.now()}`,
  });

  await user.save();
  const token = createToken(user);
  res.status(201).json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

app.get("/api/auth/me", authMiddleware, (req, res) => {
  const user = req.user;
  res.json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

// The original database routes remain available at /documents.  /api/documents
// is the browser-facing namespace used by the integrated React application.
app.use("/documents", apiKeyMiddleware, authMiddleware, documentsRouter);
app.use("/api/documents", apiKeyMiddleware, authMiddleware, documentsRouter);

app.post("/api/export/html", (req, res) => {
  const content = sanitizeContent(req.body.content || "");
  res.type("html").attachment("syncdoc.html").send(content);
});

app.use("/api/team", authMiddleware, teamRouter);
app.use(errorHandler);

const server = http.createServer(app);
const io = new Server(server, {
  cors: corsOptions,
  pingTimeout: 20000,
  pingInterval: 10000,
});
socketHandler(io);

module.exports = { app, server };
