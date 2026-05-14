import { Router } from "express";
import {
  liveRetroState,
  mockParticipants,
  getNextFeedbackId,
} from "../data/mockData.js";
import { processLiveFeedback } from "../services/aiService.js";

const router = Router();

// POST /api/live-retro/start - Start a live retro session
router.post("/start", (req, res) => {
  liveRetroState.isLive = true;
  liveRetroState.startedAt = new Date().toISOString();

  res.json({
    success: true,
    message: "Live retro session started",
    participants: mockParticipants,
    isLive: true,
    startedAt: liveRetroState.startedAt,
  });
});

// POST /api/live-retro/end - End the live retro session
router.post("/end", (req, res) => {
  liveRetroState.isLive = false;
  liveRetroState.startedAt = null;

  res.json({
    success: true,
    message: "Live retro session ended",
    isLive: false,
    feedbackCount: liveRetroState.feedbacks.length,
  });
});

// GET /api/live-retro/feedbacks - Get all live feedbacks
router.get("/feedbacks", (req, res) => {
  res.json({
    isLive: liveRetroState.isLive,
    participants: mockParticipants,
    feedbacks: liveRetroState.feedbacks,
  });
});

// POST /api/live-retro/feedbacks - Add a new feedback during live retro
router.post("/feedbacks", async (req, res) => {
  try {
    const { raw } = req.body;

    if (!raw || !raw.trim()) {
      return res.status(400).json({ error: "Feedback text is required" });
    }

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now
      .getMinutes()
      .toString()
      .padStart(2, "0")}`;

    const newFeedback = {
      id: getNextFeedbackId(),
      raw,
      safe: "",
      status: "processing",
      time: timeStr,
    };

    liveRetroState.feedbacks.push(newFeedback);

    // Return immediately with processing status
    res.status(201).json(newFeedback);

    // Process in background (simulate AI)
    const safeFeedback = await processLiveFeedback(raw);
    const fb = liveRetroState.feedbacks.find((f) => f.id === newFeedback.id);
    if (fb) {
      fb.safe = safeFeedback;
      fb.status = "processed";
    }
  } catch (error) {
    console.error("Live feedback error:", error);
    res.status(500).json({ error: "Failed to process feedback" });
  }
});

export default router;
