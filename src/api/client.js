import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ---- Stats & Agenda ----

export async function fetchStats() {
  const { data } = await api.get("/stats");
  return data;
}

export async function fetchAgenda() {
  const { data } = await api.get("/agenda");
  return data;
}

export async function addAgendaItem(item) {
  const { data } = await api.post("/agenda", item);
  return data;
}

// ---- Feedback ----

export async function analyzeFeedback(feedback) {
  const { data } = await api.post("/feedback/analyze", { feedback });
  return data;
}

// ---- Actions (Kanban) ----

export async function fetchActions() {
  const { data } = await api.get("/actions");
  return data;
}

export async function createAction(action) {
  const { data } = await api.post("/actions", action);
  return data;
}

export async function updateActionStatus(id, status) {
  const { data } = await api.patch(`/actions/${id}/status`, { status });
  return data;
}

// ---- Past Retros ----

export async function fetchPastRetros() {
  const { data } = await api.get("/past-retros");
  return data;
}

// ---- Automations ----

export async function fetchAutomations() {
  const { data } = await api.get("/automations");
  return data;
}

// ---- Chat ----

export async function sendChatMessage(message) {
  const { data } = await api.post("/chat", { message });
  return data;
}

// ---- Live Retro ----

export async function startLiveRetro() {
  const { data } = await api.post("/live-retro/start");
  return data;
}

export async function endLiveRetro() {
  const { data } = await api.post("/live-retro/end");
  return data;
}

export async function fetchLiveFeedbacks() {
  const { data } = await api.get("/live-retro/feedbacks");
  return data;
}

export async function submitLiveFeedback(raw) {
  const { data } = await api.post("/live-retro/feedbacks", { raw });
  return data;
}

// ---- Team (Admin) ----

export async function fetchTeamMembers() {
  const { data } = await api.get("/team");
  return data;
}

export async function inviteTeamMember(memberData) {
  const { data } = await api.post("/team/invite", memberData);
  return data;
}

export default api;
