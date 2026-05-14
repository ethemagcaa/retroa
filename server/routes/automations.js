import { Router } from "express";
import { automations } from "../data/mockData.js";

const router = Router();

// GET /api/automations - List all automation workflows
router.get("/", (req, res) => {
  res.json(automations);
});

export default router;
