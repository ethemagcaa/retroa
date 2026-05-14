import { Router } from "express";
import { kanbanActions, getNextActionId } from "../data/mockData.js";

const router = Router();

// GET /api/actions - Get all actions grouped by status
router.get("/", (req, res) => {
  const grouped = {
    open: kanbanActions.filter((a) => a.status === "open"),
    inProgress: kanbanActions.filter((a) => a.status === "inProgress"),
    solved: kanbanActions.filter((a) => a.status === "solved"),
  };
  res.json(grouped);
});

// POST /api/actions - Create a new action
router.post("/", (req, res) => {
  const { title, owner, due, status } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const newAction = {
    id: getNextActionId(),
    title,
    owner: owner || "Belirlenmedi",
    due: due || "Sonraki Sprint",
    repeated: false,
    status: status || "open",
  };

  kanbanActions.push(newAction);
  res.status(201).json(newAction);
});

// PATCH /api/actions/:id/status - Update action status
router.patch("/:id/status", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { status } = req.body;

  const validStatuses = ["open", "inProgress", "solved"];
  if (!validStatuses.includes(status)) {
    return res
      .status(400)
      .json({ error: `Status must be one of: ${validStatuses.join(", ")}` });
  }

  const action = kanbanActions.find((a) => a.id === id);
  if (!action) {
    return res.status(404).json({ error: "Action not found" });
  }

  action.status = status;
  if (status === "solved") {
    action.due = "Tamamlandı";
  }

  res.json(action);
});

export default router;
