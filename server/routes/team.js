import { Router } from "express";

// Fallback mock data
export let teamMembers = [
  {
    id: 1,
    full_name: "Onur E.",
    email: "onur@example.com",
    team: "Scrum Master",
    role: "Scrum Master",
    status: "active",
  },
  {
    id: 2,
    full_name: "Ayşe K.",
    email: "ayse@example.com",
    team: "QA",
    role: "QA Lead",
    status: "active",
  },
];

let nextMemberId = 3;

const router = Router();

// GET /api/team
router.get("/", (req, res) => {
  res.json(teamMembers);
});

// POST /api/team/invite
router.post("/invite", async (req, res) => {
  try {
    const { full_name, email, team, role } = req.body;

    if (!full_name || !email) {
      return res.status(400).json({ error: "Full name and email required" });
    }

    const newMember = {
      id: nextMemberId++,
      full_name,
      email,
      team: team || "General",
      role: role || "Member",
      status: "pending",
    };

    teamMembers.push(newMember);

    // Provide structure for n8n webhook / email trigger in the future
    console.log(`[Webhook Ready] Send invite email to ${email}`);

    res.status(201).json(newMember);
  } catch (error) {
    console.error("Invite error:", error);
    res.status(500).json({ error: "Failed to invite member" });
  }
});

export default router;
