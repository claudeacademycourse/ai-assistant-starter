/**
 * fake-ai.ts
 *
 * Simulates an AI assistant without any real API calls.
 * The logic works by:
 *  1. Detecting keywords in the user's message
 *  2. Picking a matching response template
 *  3. Injecting a snippet of the user's words to make it feel personal
 *
 * To customise: add new entries to RESPONSE_PATTERNS below.
 */

// ── Types ────────────────────────────────────────────────────────────────────

export type Message = {
  /** Unique ID for React list keys */
  id: string;
  /** Who sent the message */
  role: "user" | "assistant";
  /** The message text */
  content: string;
  /** Unix timestamp (ms) */
  timestamp: number;
};

// ── Response patterns ─────────────────────────────────────────────────────────

/**
 * Each pattern has:
 *  - keywords: trigger words to look for in the user's message
 *  - responses: a pool of reply templates
 *    (use {topic} to inject a keyword from the user's message)
 */
const RESPONSE_PATTERNS: {
  keywords: string[];
  responses: string[];
}[] = [
  {
    // Questions about "how"
    keywords: ["how", "explain", "teach", "show me", "walk me through"],
    responses: [
      "Great question! The key to understanding {topic} is breaking it into small steps. Start with the basics — what's the simplest form of the problem? Once you have that, the rest usually follows naturally.",
      "To tackle {topic}, I'd approach it like this: first, understand the goal. Then identify the inputs and outputs. Finally, work backwards from the result you want. Does that framing help?",
      "Here's a simple way to think about {topic}: imagine you're explaining it to a friend who has never heard of it before. What's the one sentence that captures the idea? Start there.",
    ],
  },
  {
    // Questions about "what"
    keywords: ["what is", "what are", "what does", "define", "meaning"],
    responses: [
      "{topic} is essentially a way of solving a specific problem in a structured and repeatable manner. Think of it as a tool in your mental toolbox.",
      "At its core, {topic} refers to a concept that helps you think more clearly about a certain kind of challenge. The name might sound complex, but the idea is usually quite intuitive.",
      "Good question — {topic} is one of those ideas that's easier to understand by example. In practice, it shows up whenever you need to organise, transform, or move information.",
    ],
  },
  {
    // Questions about code / programming
    keywords: ["code", "function", "bug", "error", "programming", "debug", "javascript", "typescript", "python"],
    responses: [
      "When debugging {topic}, start by isolating the problem. Comment out sections until the issue disappears — that tells you exactly where the fault is. Then read the error message carefully; it almost always points at the right line.",
      "For {topic}, a clean function usually does exactly one thing. If yours is doing two or three things, split it up. Smaller functions are easier to test and debug.",
      "The most common mistake with {topic} is assuming the data is in the shape you expect. Always log your inputs before processing them — you'll catch 90% of bugs that way.",
    ],
  },
  {
    // Questions about ideas / creativity
    keywords: ["idea", "suggest", "recommend", "options", "alternative", "better"],
    responses: [
      "Here are three angles on {topic} worth considering: (1) the simple, obvious approach — often underrated; (2) the scalable approach — more setup but pays off later; (3) the creative approach — sometimes the unexpected answer is the best one.",
      "When thinking about {topic}, it helps to ask: what problem am I actually trying to solve? Sometimes the question itself changes once you look at it from that angle.",
      "My recommendation for {topic} would be to prototype quickly first. Don't over-engineer early on — get something working, then refine it based on what you learn.",
    ],
  },
  {
    // Questions about "why"
    keywords: ["why", "reason", "purpose", "benefit", "advantage"],
    responses: [
      "The reason {topic} matters is that it saves you time and mental energy in the long run. Upfront investment in understanding it pays back many times over.",
      "There are a few good reasons to care about {topic}: clarity, consistency, and confidence. When you understand the 'why', the 'how' becomes much easier to remember.",
      "The core benefit of {topic} is that it gives you a shared language. Instead of explaining the same concept from scratch every time, you can reference it by name.",
    ],
  },
  {
    // Greetings
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "howdy"],
    responses: [
      "Hey there! I'm your AI assistant. What's on your mind today?",
      "Hello! Ready to dive into whatever you're working on. What can I help you with?",
      "Hi! Great to meet you. Feel free to ask me anything — I'm here to help.",
    ],
  },
  {
    // Thanks
    keywords: ["thank", "thanks", "appreciate", "helpful", "great answer"],
    responses: [
      "You're very welcome! Let me know if anything else comes up.",
      "Happy to help! Feel free to ask follow-up questions anytime.",
      "Glad that was useful! What else would you like to explore?",
    ],
  },
  {
    // Help / capability questions
    keywords: ["help", "can you", "are you able", "do you know", "capable"],
    responses: [
      "Absolutely, I can help with that. Tell me more about what you're trying to accomplish with {topic} and I'll do my best to guide you.",
      "That's right in my wheelhouse. Give me more context about your situation with {topic} and we can work through it together.",
      "Yes! I can definitely help with {topic}. What specifically would you like to know?",
    ],
  },
];

// Fallback replies when no keyword matches
const FALLBACK_RESPONSES = [
  "That's an interesting point. Could you tell me more about what you're hoping to achieve? The more context you give me, the better I can help.",
  "I want to make sure I give you the most useful answer. Can you expand on what you mean? Even a sentence or two of context helps a lot.",
  "Noted! Here's my thinking: approach this problem from first principles. Strip away assumptions, define the goal clearly, then work forward step by step.",
  "Great prompt. My suggestion would be to start small — pick the simplest version of the problem and solve that first. Then scale up once it's working.",
  "Interesting! The best way I can help here is to ask: what does success look like for you? Once we define the target, the path becomes clearer.",
];

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Picks a random item from an array */
function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Extracts a short "topic snippet" from the user's message.
 * Used to fill the {topic} placeholder in response templates,
 * making replies feel personalised.
 */
function extractTopic(message: string): string {
  // Strip question words and common filler from the start
  const cleaned = message
    .toLowerCase()
    .replace(/^(what is|what are|how do|how does|why is|why does|can you|tell me about)\s+/i, "")
    .replace(/[?!.,]/g, "")
    .trim();

  // Take the first 4 words max — enough for context without being verbose
  const words = cleaned.split(" ").slice(0, 4);
  return words.join(" ") || "that";
}

/** Simulates a realistic network delay (600ms – 1500ms) */
function simulatedDelay(): Promise<void> {
  const ms = 600 + Math.random() * 900;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Creates a unique ID for each message */
export function createMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

// ── Main export ───────────────────────────────────────────────────────────────

/**
 * getFakeAIResponse
 *
 * Given a user's message string, waits a short delay (to simulate
 * network latency) then returns a response string.
 *
 * Usage:
 *   const reply = await getFakeAIResponse("How does useEffect work?");
 */
export async function getFakeAIResponse(userMessage: string): Promise<string> {
  // Wait a bit so it doesn't feel instant (more realistic)
  await simulatedDelay();

  const lower = userMessage.toLowerCase();
  const topic = extractTopic(userMessage);

  // Find the first pattern whose keywords appear in the message
  for (const pattern of RESPONSE_PATTERNS) {
    const matched = pattern.keywords.some((kw) => lower.includes(kw));
    if (matched) {
      const template = pickRandom(pattern.responses);
      // Replace the {topic} placeholder with the extracted topic
      return template.replace(/\{topic\}/g, topic);
    }
  }

  // No pattern matched — return a generic fallback
  return pickRandom(FALLBACK_RESPONSES);
}
