// ============================================
// RetroMind AI - AI Service (Mock)
// This module simulates AI responses.
// Replace these functions with Gemini API calls later.
// Each function has a clear interface that Gemini can plug into.
// ============================================

/**
 * Analyze anonymous feedback and produce a safe, constructive version.
 * @param {string} rawFeedback - The raw, potentially personal feedback
 * @returns {Promise<{original: string, safe: string, category: string, priority: string}>}
 */
export async function analyzeFeedback(rawFeedback) {
  // Simulate processing delay
  await delay(1500);

  // Mock AI transformation responses based on keywords
  const responses = [
    {
      keywords: ["geç", "teslim", "yetiştiremiyorum"],
      safe: "Development teslimatlarındaki gecikmeler QA sürecini etkiliyor. Sprint içinde teslim tarihleri daha görünür hale getirilmeli ve blocker durumları günlük olarak paylaşılmalı.",
      category: "Süreç & İletişim",
      priority: "High",
    },
    {
      keywords: ["daily", "toplantı", "gelmiyor", "katılım"],
      safe: "Daily toplantılarına katılım saatlerinde düzensizlik var. Takım içi kural hatırlatması yapılmalı.",
      category: "Takım Kültürü",
      priority: "Medium",
    },
    {
      keywords: ["dokümantasyon", "kod", "kaybol", "anla"],
      safe: "Eksik dokümantasyon task onboarding sürelerini uzatıyor. DoD (Definition of Done) kriterlerine dokümantasyon şartı eklenmeli.",
      category: "Code Quality",
      priority: "High",
    },
    {
      keywords: ["test", "ortam", "çök", "bekleme", "stabil"],
      safe: "Test ortamı stabilite sorunları sprint hızını düşürüyor. Altyapı iyileştirmesi planlanmalı.",
      category: "Altyapı",
      priority: "High",
    },
    {
      keywords: ["review", "PR", "bekle"],
      safe: "Code review süreleri sprint akışını yavaşlatıyor. PR review için net bir SLA belirlenmeli.",
      category: "Code Review",
      priority: "Medium",
    },
  ];

  const lowerFeedback = rawFeedback.toLowerCase();
  const matched = responses.find((r) =>
    r.keywords.some((kw) => lowerFeedback.includes(kw))
  );

  if (matched) {
    return {
      original: rawFeedback,
      safe: matched.safe,
      category: matched.category,
      priority: matched.priority,
    };
  }

  // Default response for unmatched feedback
  return {
    original: rawFeedback,
    safe: `Takım tarafından dile getirilen bir konu tespit edildi: "${rawFeedback.substring(0, 50)}..." Bu konunun yapıcı bir şekilde ele alınması ve aksiyon planı oluşturulması önerilir.`,
    category: "Genel",
    priority: "Medium",
  };
}

/**
 * Process a live retro feedback in real-time.
 * Converts raw feedback to a safe, constructive agenda item.
 * @param {string} rawFeedback - The raw feedback text
 * @returns {Promise<string>} - The safe version
 */
export async function processLiveFeedback(rawFeedback) {
  // Simulate AI processing time (2-4 seconds)
  await delay(2000 + Math.random() * 2000);

  const result = await analyzeFeedback(rawFeedback);
  return result.safe;
}

/**
 * Generate a chatbot response for the AI coach.
 * @param {string} userMessage - The user's message
 * @param {Array} history - Chat history for context
 * @returns {Promise<string>} - AI response
 */
export async function generateChatResponse(userMessage, history = []) {
  await delay(1200);

  const lowerMsg = userMessage.toLowerCase();

  if (lowerMsg.includes("retro") || lowerMsg.includes("gündem")) {
    return "Bu konuyu anonim retro gündemine ekleyebilirim. Böylece takım toplantısında kimseyi rahatsız etmeden konuşabilirsiniz. İster misin? 🎯";
  }

  if (
    lowerMsg.includes("tavsiye") ||
    lowerMsg.includes("öneri") ||
    lowerMsg.includes("ne yapmalı")
  ) {
    return "Bu tür durumlar takımlarda sık yaşanır. Öncelikle durumu kişiselleştirmeden, süreç odaklı bir yaklaşımla ele almayı önerebilirim. Somut bir aksiyon maddesi oluşturmamı ister misin?";
  }

  if (
    lowerMsg.includes("sinir") ||
    lowerMsg.includes("kız") ||
    lowerMsg.includes("problem")
  ) {
    return "Anlıyorum, bu durum sinir bozucu olabilir. Ama bunu yapıcı bir geri bildirime çevirebiliriz. Sorunun temel nedenine odaklanalım - hangi süreç iyileştirmesi bu durumu düzeltebilir?";
  }

  if (
    lowerMsg.includes("merhaba") ||
    lowerMsg.includes("selam") ||
    lowerMsg.includes("hey")
  ) {
    return "Merhaba! 👋 Ben RetroMind AI koçuyum. Bana takımınla ilgili paylaşmak istediğin bir şey varsa dinliyorum. Tamamen anonim ve güvenli bir ortamdasın.";
  }

  return "Seni duyuyorum. Bu konuyu daha detaylı konuşalım. Bunu retro gündemine anonim bir madde olarak eklememi mi yoksa sadece bir tavsiye mi istiyorsun?";
}

/**
 * Generate mood analysis summary for the team.
 * @param {Array} feedbacks - Array of feedback items
 * @returns {Promise<string>} - Mood analysis text
 */
export async function generateMoodAnalysis(feedbacks = []) {
  await delay(800);

  return 'Takım modu genel olarak pozitif ancak QA ekibi üzerindeki iş yükü riski artış gösteriyor. Test süreleri için ek buffer planlaması önerilir.';
}

// Helper
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
