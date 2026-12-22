import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load environment variables from a local .env file if one exists.
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

// Basic root route so visiting the server URL gives a clear message.
app.get("/", (_req, res) => {
  res.json({
    service: "civicassist-backend",
    message: "CivicAssist AI Express backend is running.",
    healthCheck: "/api/health",
  });
});

// Phase 1 health-check endpoint.
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "civicassist-backend",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

app.listen(PORT, () => {
  console.log(`CivicAssist AI backend running at http://localhost:${PORT}`);
});
