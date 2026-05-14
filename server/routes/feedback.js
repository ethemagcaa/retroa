import { Router } from "express";
import { analyzeFeedback } from "../services/aiService.js";

const router = Router();

// POST /api/feedback/analyze - Analyze anonymous feedback with AI
router.post("/analyze", async (req, res) => {
  try {
    const { feedback } = req.body;

    if (!feedback || !feedback.trim()) {
      return res.status(400).json({ error: "Feedback text is required" });
    }

    const result = await analyzeFeedback(feedback);
    res.json(result);
  } catch (error) {
    console.error("Feedback analysis error:", error);
    res.status(500).json({ error: "AI analysis failed. Please try again." });
  }
});

export default router;
