import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import statsRoutes from "./routes/stats.js";
import feedbackRoutes from "./routes/feedback.js";
import actionsRoutes from "./routes/actions.js";
import pastRetrosRoutes from "./routes/pastRetros.js";
import automationsRoutes from "./routes/automations.js";
import chatRoutes from "./routes/chat.js";
import liveRetroRoutes from "./routes/liveRetro.js";
import teamRoutes from "./routes/team.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

// Request logging (development)
if (process.env.NODE_ENV !== "production") {
  app.use((req, _res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

// API Routes
app.use("/api", statsRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/actions", actionsRoutes);
app.use("/api/past-retros", pastRetrosRoutes);
app.use("/api/automations", automationsRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/live-retro", liveRetroRoutes);
app.use("/api/team", teamRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, _req, res, _next) => {
  console.error("Server error:", err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`\n🚀 RetroMind AI Server running on http://localhost:${PORT}`);
  console.log(`📡 API ready at http://localhost:${PORT}/api\n`);
});
