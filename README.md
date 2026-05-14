# RetroMind AI 🧠

AI-powered retrospective meeting management platform. Collects anonymous feedback, transforms them into constructive action items using AI, and tracks team health over sprints.

## Features

- **📊 Dashboard** — Real-time team stats, mood analysis, and quick agenda overview
- **🔴 Live Retro** — Start/end retro sessions with live AI-powered feedback processing
- **🛡️ Anonymous Safebox** — Submit raw feedback and let AI transform it into constructive actions
- **📋 AI Agenda** — AI-generated retro agenda items from collected feedback
- **📌 Kanban Board** — Track action items (Open → In Progress → Solved)
- **📈 History & Mood** — Past retros with mood trends
- **⚙️ Automations** — n8n webhook automation workflows
- **💬 AI Coach** — Anonymous chatbot for team coaching

## Tech Stack

| Layer     | Technology                          |
| --------- | ----------------------------------- |
| Frontend  | React 19, Vite 8, Tailwind CSS v4  |
| Backend   | Node.js, Express 5                 |
| UI        | Framer Motion, Lucide Icons        |
| AI (mock) | Modular AI service (Gemini-ready)  |

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm 9+

### Setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd retro

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env if needed (defaults work out of the box)

# 4. Start development servers (client + backend)
npm run dev
```

This will start:
- **Frontend** → http://localhost:5173
- **Backend API** → http://localhost:3001

### Available Scripts

| Command            | Description                              |
| ------------------ | ---------------------------------------- |
| `npm run dev`      | Start both frontend and backend servers  |
| `npm run dev:client` | Start only the Vite dev server         |
| `npm run dev:server` | Start only the Express backend         |
| `npm run build`    | Build for production                     |
| `npm run preview`  | Preview production build                 |

## API Endpoints

| Method | Endpoint                      | Description                     |
| ------ | ----------------------------- | ------------------------------- |
| GET    | `/api/stats`                  | Dashboard statistics            |
| GET    | `/api/agenda`                 | AI-generated retro agenda       |
| POST   | `/api/agenda`                 | Add item to agenda              |
| POST   | `/api/feedback/analyze`       | Analyze anonymous feedback      |
| GET    | `/api/actions`                | Get all actions (kanban)        |
| POST   | `/api/actions`                | Create new action               |
| PATCH  | `/api/actions/:id/status`     | Update action status            |
| GET    | `/api/past-retros`            | List past retrospectives        |
| GET    | `/api/automations`            | List automation workflows       |
| POST   | `/api/chat`                   | Send chat message to AI coach   |
| POST   | `/api/live-retro/start`       | Start live retro session        |
| POST   | `/api/live-retro/end`         | End live retro session          |
| GET    | `/api/live-retro/feedbacks`   | Get live session feedbacks      |
| POST   | `/api/live-retro/feedbacks`   | Submit feedback during live     |

## Project Structure

```
retro/
├── server/                    # Express backend
│   ├── index.js               # Server entry point
│   ├── data/
│   │   └── mockData.js        # Centralized mock data
│   ├── routes/
│   │   ├── stats.js           # Stats & agenda routes
│   │   ├── feedback.js        # Feedback analysis routes
│   │   ├── actions.js         # Kanban CRUD routes
│   │   ├── pastRetros.js      # History routes
│   │   ├── automations.js     # Automation routes
│   │   ├── chat.js            # Chat routes
│   │   └── liveRetro.js       # Live retro session routes
│   └── services/
│       └── aiService.js       # Mock AI (Gemini-ready)
├── src/                       # React frontend
│   ├── api/
│   │   └── client.js          # API client (axios)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx
│   │   │   └── Header.jsx
│   │   ├── tabs/
│   │   │   ├── DashboardTab.jsx
│   │   │   ├── LiveRetroTab.jsx
│   │   │   ├── SafeboxTab.jsx
│   │   │   ├── AgendaTab.jsx
│   │   │   ├── KanbanTab.jsx
│   │   │   ├── HistoryMoodTab.jsx
│   │   │   └── AutomationsTab.jsx
│   │   ├── ui/
│   │   │   └── index.jsx      # Reusable UI components
│   │   ├── ChatWidget.jsx
│   │   └── SmartNotification.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .env
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Adding Gemini API (Next Step)

The AI service (`server/services/aiService.js`) is designed to be easily swapped with real Gemini API calls:

1. Add your `GEMINI_API_KEY` to `.env`
2. Install Gemini SDK: `npm install @google/generative-ai`
3. Replace mock functions in `aiService.js` with real Gemini calls
4. Each function has clear JSDoc interfaces documenting expected inputs/outputs

## License

MIT

N8N:
<img width="1600" height="742" alt="n8nson" src="https://github.com/user-attachments/assets/ea676b2e-73e6-4883-8884-744977cc9f6d" />


