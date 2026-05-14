// ============================================
// RetroMind AI - Mock Data Store
// All mock data is centralized here.
// This data will be served by the API endpoints.
// ============================================

export const stats = {
  openActions: 8,
  solvedActions: 24,
  repeatedProblems: 2,
  teamMood: "🙂 78%",
};

export const aiAgenda = [
  {
    id: 1,
    category: "Süreç & İletişim",
    team: "Development + QA",
    priority: "High",
    summary: "Development teslimatlarındaki gecikmeler QA sürecini etkiliyor.",
    action:
      "Sprint içinde teslim tarihleri daha görünür hale getirilmeli ve blocker durumları günlük olarak paylaşılmalı.",
    owner: "Scrum Master",
    deadline: "Sprint 23 Başı",
  },
  {
    id: 2,
    category: "Code Review",
    team: "Development",
    priority: "Medium",
    summary: "Code review süreleri sprint akışını yavaşlatıyor.",
    action: "PR review için net bir SLA (24 saat) belirlenmeli.",
    owner: "Tech Lead",
    deadline: "Hemen",
  },
];

export let kanbanActions = [
  {
    id: 101,
    title: "Dev teslim tarihleri board üzerinde netleştirilecek",
    owner: "Team Lead",
    due: "2 gün kaldı",
    repeated: true,
    status: "open",
  },
  {
    id: 102,
    title: "Yeni test ortamı credential'ları paylaşılacak",
    owner: "DevOps",
    due: "Yarın",
    repeated: false,
    status: "open",
  },
  {
    id: 201,
    title: "PR review SLA süresi dökümante edilecek",
    owner: "Development",
    due: "5 gün kaldı",
    repeated: false,
    status: "inProgress",
  },
  {
    id: 301,
    title: "QA test buffer süresi sprint planına eklendi",
    owner: "QA + SM",
    due: "Tamamlandı",
    repeated: false,
    status: "solved",
  },
  {
    id: 302,
    title: "Geçmiş retro aksiyonları gözden geçirildi",
    owner: "Product",
    due: "Tamamlandı",
    repeated: false,
    status: "solved",
  },
];

export const pastRetros = [
  {
    id: 1,
    name: "Sprint 21 Retro",
    date: "12 Mayıs 2026",
    mood: "🙂 Pozitif",
    open: 2,
    solved: 5,
  },
  {
    id: 2,
    name: "Sprint 20 Retro",
    date: "28 Nisan 2026",
    mood: "😐 Yoğun/Stresli",
    open: 4,
    solved: 3,
  },
  {
    id: 3,
    name: "Sprint 19 Retro",
    date: "14 Nisan 2026",
    mood: "😟 Riskli",
    open: 1,
    solved: 7,
  },
];

export const automations = [
  {
    id: 1,
    title: "QA Ekibi Özet Maili",
    desc: "Retro sonrası QA'i ilgilendiren aksiyonları otomatik derler ve mail atar.",
    active: true,
  },
  {
    id: 2,
    title: "Dev Ekibi Özet Maili",
    desc: "Development ekibi için kritik SLA ve blocker hatırlatmalarını gönderir.",
    active: true,
  },
  {
    id: 3,
    title: "Akıllı Hatırlatıcı",
    desc: "Deadline'a 2 gün kala Slack üzerinden kişiye özel uyarı gönderir.",
    active: true,
  },
  {
    id: 4,
    title: "Yeni Retro Hazırlığı",
    desc: "Retroya 1 gün kala çözülmeyen maddeleri yeni gündeme taşır.",
    active: false,
  },
];

export const mockParticipants = [
  {
    id: 1,
    name: "Onur E.",
    role: "Scrum Master",
    avatar: "OE",
    speaking: true,
    mood: "🙂",
    color: "from-purple-500 to-cyan-500",
    micOn: true,
  },
  {
    id: 2,
    name: "Ayşe K.",
    role: "QA Lead",
    avatar: "AK",
    speaking: false,
    mood: "😐",
    color: "from-emerald-500 to-teal-500",
    micOn: false,
  },
  {
    id: 3,
    name: "Can T.",
    role: "Senior Dev",
    avatar: "CT",
    speaking: false,
    mood: "😟",
    color: "from-rose-500 to-orange-500",
    micOn: false,
  },
  {
    id: 4,
    name: "Zeynep B.",
    role: "Product",
    avatar: "ZB",
    speaking: false,
    mood: "🙂",
    color: "from-blue-500 to-indigo-500",
    micOn: false,
  },
];

// Live Retro session state
export let liveRetroState = {
  isLive: false,
  startedAt: null,
  feedbacks: [
    {
      id: 1,
      raw: "Yine test ortamı çöktü, bütün gün bekledik.",
      safe: "Test ortamı stabilite sorunları sprint hızını düşürüyor. Altyapı iyileştirmesi planlanmalı.",
      status: "processed",
      time: "15:02",
    },
    {
      id: 2,
      raw: "Kimse daily'lere vaktinde gelmiyor",
      safe: "Daily toplantılarına katılım saatlerinde düzensizlik var. Takım içi kural hatırlatması yapılmalı.",
      status: "processed",
      time: "15:10",
    },
    {
      id: 3,
      raw: "Ahmet abi dokümantasyon yazmadığı için kodda kayboluyorum, 2 günüm çöp oldu.",
      safe: "",
      status: "processing",
      time: "15:14",
    },
  ],
};

// Chat history
export let chatHistory = [
  {
    id: 1,
    role: "assistant",
    content:
      "Buraya güvenli şekilde anlatabilirsin. İstersen bunu anonim retro gündemine çevirebilirim. 🤫",
  },
];

// ID counters
let nextActionId = 400;
let nextFeedbackId = 4;
let nextAgendaId = 3;
let nextChatId = 2;

export function getNextActionId() {
  return nextActionId++;
}
export function getNextFeedbackId() {
  return nextFeedbackId++;
}
export function getNextAgendaId() {
  return nextAgendaId++;
}
export function getNextChatId() {
  return nextChatId++;
}
