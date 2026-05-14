import { Router } from "express";
import {
  stats,
  aiAgenda,
  getNextAgendaId,
} from "../data/mockData.js";

const router = Router();

// GET /api/stats - Dashboard statistics
router.get("/stats", (req, res) => {
  res.json(stats);
});

// GET /api/agenda - AI-generated retro agenda
router.get("/agenda", (req, res) => {
  res.json(aiAgenda);
});

// POST /api/agenda - Add item to agenda
router.post("/agenda", (req, res) => {
  const { summary, category, priority, action, owner, deadline, team } = req.body;

  if (!summary) {
    return res.status(400).json({ error: "Summary is required" });
  }

  const newItem = {
    id: getNextAgendaId(),
    category: category || "Genel",
    team: team || "Tüm Takım",
    priority: priority || "Medium",
    summary,
    action: action || "Aksiyon belirlenmedi.",
    owner: owner || "Belirlenmedi",
    deadline: deadline || "Sonraki Sprint",
  };

  aiAgenda.push(newItem);
  res.status(201).json(newItem);
});

export default router;
