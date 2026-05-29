import Groq from "groq-sdk";
import dotenv from "dotenv";

// Load .env.local explicitly for local dev
dotenv.config({ path: ".env.local" });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

  try {
    const { text, count = 10, type = "concept", bilingual = false } = req.body;

    if (!text || text.length < 50) {
      return res.status(400).json({ error: "Text too short. Minimum 50 characters." });
    }

    if (text.length > 30000) {
      return res.status(400).json({ error: "Text too long. Maximum 30,000 characters." });
    }

    const validTypes = ["definition", "concept", "truefalse", "fillin", "cloze"];
    if (!validTypes.includes(type)) {
      return res.status(400).json({ error: `Invalid type. Must be one of: ${validTypes.join(", ")}` });
    }

    const clampedCount = Math.min(Math.max(parseInt(count) || 10, 5), 50);

    const typeInstructions = {
      definition: "Term on front → Definition on back",
      concept: "Question on front → Detailed explanation on back",
      truefalse: "True/False statement on front → T/F answer with reasoning on back",
      fillin: "Sentence with a blank (___) on front → The missing word/phrase on back",
      cloze: "Paragraph with a key term blanked out on front → The missing term with context on back",
    };

    const prompt = `You are an expert flashcard generator for students. Given the following text, generate exactly ${clampedCount} high-quality flashcards.

Card type: ${type} — ${typeInstructions[type]}
${bilingual ? "IMPORTANT: Write the card backs in Filipino (Tagalog). Keep fronts in English." : ""}

Rules:
- Each card must be self-contained and educational
- Vary difficulty across easy, medium, and hard
- Generate a short helpful hint for each card
- Assign a specific topic/subtopic to each card
- Return ONLY a valid JSON array, no markdown, no explanation, no code fences

JSON format:
[
  { "front": "...", "back": "...", "topic": "...", "difficulty": "easy|medium|hard", "hint": "..." }
]

Text to generate flashcards from:
${text}`.trim();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.4,
      max_tokens: 4096,
    });

    const raw = completion.choices[0].message.content;

    let cards;
    try {
      cards = JSON.parse(raw);
    } catch {
      const jsonMatch = raw.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        cards = JSON.parse(jsonMatch[0]);
      } else {
        return res.status(500).json({ error: "AI returned invalid format. Please try again." });
      }
    }

    if (!Array.isArray(cards)) {
      return res.status(500).json({ error: "AI returned invalid format. Please try again." });
    }

    const validCards = cards
      .filter(c => c.front && c.back)
      .map(c => ({
        front: String(c.front).trim(),
        back: String(c.back).trim(),
        topic: String(c.topic || "General").trim(),
        difficulty: ["easy", "medium", "hard"].includes(c.difficulty) ? c.difficulty : "medium",
        hint: String(c.hint || "").trim(),
      }));

    res.json({ cards: validCards });
  } catch (err) {
    console.error("Generate error:", err);
    res.status(500).json({ error: "Failed to generate flashcards. Please try again." });
  }
}
