import { Router } from "express";
import { pastRetros } from "../data/mockData.js";

const router = Router();

// GET /api/past-retros - List of past retrospectives
router.get("/", (req, res) => {
  res.json(pastRetros);
});

export default router;
