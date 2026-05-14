import { Router } from "express";
import { chatHistory, getNextChatId } from "../data/mockData.js";
import { generateChatResponse } from "../services/aiService.js";

const router = Router();

// POST /api/chat - Send message and get AI response
router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Add user message to history
    const userMsg = {
      id: getNextChatId(),
      role: "user",
      content: message,
    };
    chatHistory.push(userMsg);

    // Generate AI response
    const aiResponse = await generateChatResponse(message, chatHistory);

    const assistantMsg = {
      id: getNextChatId(),
      role: "assistant",
      content: aiResponse,
    };
    chatHistory.push(assistantMsg);

    res.json({
      userMessage: userMsg,
      assistantMessage: assistantMsg,
    });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Chat response failed. Please try again." });
  }
});

export default router;
