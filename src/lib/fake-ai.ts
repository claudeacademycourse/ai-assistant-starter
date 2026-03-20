/**
 * fake-ai.ts
 *
 * Simulates a friendly web design tutor for complete beginners.
 * No APIs, no backend — all responses are built into this file.
 *
 * How it works:
 *  1. Scan the user's message for keywords
 *  2. Match the first relevant topic group
 *  3. Pick a random response from that group's pool
 *
 * To add a new topic: add a new entry to RESPONSE_PATTERNS below.
 */

// ── Types ────────────────────────────────────────────────────────────────────

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
};

// ── Response patterns ─────────────────────────────────────────────────────────

const RESPONSE_PATTERNS: {
  keywords: string[];
  responses: string[];
}[] = [
  {
    // Parts of a website
    keywords: [
      "parts of a website", "parts of website", "sections of a website",
      "what is a header", "what is a footer", "what is a body",
      "header", "footer", "navigation", "nav bar", "navbar", "hero",
      "sidebar", "main content", "anatomy",
    ],
    responses: [
      `Great question! Every website is made up of a few core building blocks:

**Header** — the strip at the very top. It usually holds the logo on the left, and navigation links on the right (like "Home", "About", "Contact"). Think of it as the front door sign.

**Navigation (Nav)** — the menu that helps visitors move around. It lives inside the header on most sites, but can also be a sidebar on dashboards and apps.

**Hero** — the big, eye-catching section right below the header. It has a bold headline, a short description, and a button (called a CTA, or Call To Action). This is where you make your first impression.

**Body / Main Content** — everything in the middle. This is where your text, images, cards, and features live. It's the heart of the page.

**Footer** — the strip at the very bottom. It usually has links, copyright info, and sometimes a contact email or social media icons.

Every website you visit — big or small — follows roughly this same structure.`,

      `Think of a website like a newspaper:

The **header** is the masthead at the top — the name and navigation.
The **hero** is the big front-page story with the headline photo.
The **body** is all the articles and content below it.
The **footer** is the small print at the bottom with contact and legal info.

Here's the order from top to bottom:
1. Header (logo + nav links)
2. Hero (big headline + CTA button)
3. Features or Content sections
4. Footer (links + copyright)

Once you recognise this pattern, you'll see it on almost every site you visit.`,
    ],
  },

  {
    // Color palettes
    keywords: [
      "color palette", "colour palette", "colors", "colours", "coolors",
      "color scheme", "colour scheme", "pick colors", "choose colors",
      "color tool", "palette tool", "color combinations",
    ],
    responses: [
      `For finding beautiful color palettes, **Coolors** (coolors.co) is the most popular free tool out there. Here's how to use it:

1. Go to coolors.co
2. Hit the spacebar — it generates a random palette of 5 colors instantly
3. Lock any color you love by clicking the lock icon
4. Keep hitting space until you have a set that works together

A few tips for picking colors as a beginner:
- Start with one "hero" color (your brand color) and let Coolors build the rest around it
- Dark backgrounds + light text = easier to read
- Use 2–3 colors max for a clean, professional look — one main, one accent, one neutral

Other tools worth bookmarking: **Realtime Colors** (realtimecolors.com) shows your palette on a live page mockup, and **Huemint** (huemint.com) uses AI to generate palettes from a description.`,

      `**Coolors.co** is your best starting point for color palettes — it's free, fast, and used by professional designers every day.

Just press spacebar to generate random palettes, and lock colors you like. You can also search by hex code if you already have a brand color in mind.

For web design, a simple rule to follow:
- **1 background color** (usually dark or off-white)
- **1 primary accent** (your main brand color — buttons, headings)
- **1 secondary accent** (a complementary color for hover states, icons)
- **1 text color** (almost never pure #000000 — try a dark grey instead)

This 4-color system covers 90% of what you'll ever need on a website.`,
    ],
  },

  {
    // Design inspiration
    keywords: [
      "inspiration", "design inspiration", "dribbble", "dribble", "behance",
      "where to find design", "website examples", "design ideas",
      "good websites", "beautiful websites", "web design inspiration",
    ],
    responses: [
      `For web design inspiration, **Dribbble** (dribbble.com) is the go-to place. It's a gallery where professional designers share their work — UI mockups, landing pages, dashboards, mobile apps, and more.

How to use it well:
- Search for the type of project you're building (e.g. "SaaS landing page" or "portfolio")
- Save shots you like to a collection
- Pay attention to: spacing, font pairings, color choices, and how buttons look

Other great places to find inspiration:
- **Awwwards** (awwwards.com) — award-winning live websites
- **Mobbin** (mobbin.com) — real app UI screenshots from top companies
- **Land-book** (land-book.com) — specifically landing pages
- **SaaS Pages** (saaspages.app) — SaaS product pages

Pro tip: when you find something you love, don't copy it — pick 2 or 3 things you like about it (the color, the layout, the font size) and apply just those ideas to your own design.`,

      `**Dribbble.com** is where most designers go for inspiration. Think of it as Pinterest specifically for UI and web design.

Search for terms like "dark landing page", "minimal portfolio", or "SaaS dashboard" and you'll get hundreds of professional examples.

Here's a method that actually works for beginners:

1. Find 3 designs you love on Dribbble
2. Write down what specifically you like about each (e.g. "the big bold headline", "the teal accent color", "the card grid layout")
3. Mix those elements into your own design

This way you're learning what makes good design work, not just copying.

Also check out **Behance** (behance.net) for full case studies — designers there often explain their thinking, which is incredibly valuable when you're learning.`,
    ],
  },

  {
    // Fonts and typography
    keywords: [
      "font", "typeface", "typography", "google fonts", "font pairing",
      "serif", "sans serif", "sans-serif", "heading font", "body font",
      "text style", "readable",
    ],
    responses: [
      `A **font** is a specific style and size of a typeface (e.g. "Inter Bold 24px"). A **typeface** is the broader family (e.g. "Inter" or "Playfair Display"). In everyday conversation people use them interchangeably — that's fine.

For web design, fonts fall into two main categories:
- **Sans-serif** — clean, modern, no decorative strokes. Great for body text and UI. Examples: Inter, Geist, Outfit, DM Sans.
- **Serif** — has small decorative strokes at the ends of letters. Feels editorial and trustworthy. Examples: Playfair Display, Lora, Georgia.

A reliable beginner pairing: one bold serif for headings + one clean sans-serif for body text. This combination looks professional on almost any site.

**Google Fonts** (fonts.google.com) has hundreds of free web fonts. Start there.`,

      `Here's a simple font rule that will make any website look more professional:

**Use 2 fonts maximum.** One for headings (display font) and one for body text (readable font).

Good free pairings on Google Fonts:
- Playfair Display (headings) + Inter (body) — classic and elegant
- Space Grotesk (headings) + DM Sans (body) — modern and techy
- Fraunces (headings) + Source Sans 3 (body) — warm and editorial

For web, font size matters as much as the font itself:
- Body text: at least 16px — smaller is hard to read on screens
- Headings: go big (48px+) for hero headlines
- Line spacing: 1.5–1.6 for body text improves readability a lot`,
    ],
  },

  {
    // What is CSS / HTML
    keywords: [
      "what is css", "what is html", "html", "css", "what is tailwind",
      "tailwind", "stylesheet", "markup", "code", "coding",
    ],
    responses: [
      `Here's the simplest way to think about the three core web languages:

**HTML** is the structure — like the walls and rooms of a house. It defines what elements exist: headings, paragraphs, buttons, images.

**CSS** is the style — like the paint, furniture, and decoration. It controls how everything looks: colors, fonts, spacing, layout.

**JavaScript** is the behavior — like the electricity. It makes things interactive: buttons that do stuff, menus that open, forms that submit.

As a beginner, focus on HTML and CSS first. You can build beautiful, professional-looking websites with just those two. JavaScript comes later.`,

      `**Tailwind CSS** (tailwindcss.com) is a popular tool that gives you pre-built CSS classes you can apply directly in your HTML. Instead of writing your own CSS file, you add class names like "text-lg", "bg-blue-500", or "rounded-xl" right onto your elements.

It's very popular in modern web development because it's fast to use once you know the names, and the results look consistent.

For beginners though, it helps to understand plain CSS first — what "padding", "margin", "flex", and "grid" actually mean — before using a utility framework like Tailwind. That foundation makes everything easier later.`,
    ],
  },

  {
    // Spacing / layout
    keywords: [
      "spacing", "padding", "margin", "layout", "grid", "flexbox", "flex",
      "whitespace", "white space", "alignment", "center",
    ],
    responses: [
      `Spacing is one of the most underrated parts of good design. Here's the quick guide:

**Padding** — space *inside* an element, between the content and its border. Like the cushion inside a box.

**Margin** — space *outside* an element, between it and neighboring elements. Like the gap between boxes.

**Whitespace** — the empty space around content. Beginners often try to fill every pixel. Professionals do the opposite — generous whitespace makes designs feel premium and readable.

A good starting rule: double the spacing you think you need. Most beginner designs are too cramped.`,

      `For layout, the two tools you'll use most in CSS are:

**Flexbox** — great for arranging items in a row or column. Use it for navbars, button groups, and anything that needs to line up horizontally or vertically.

**Grid** — great for 2D layouts (rows AND columns at the same time). Use it for card grids, image galleries, and page structures.

In Tailwind CSS:
- "flex" turns on flexbox
- "grid grid-cols-3" creates a 3-column grid
- "gap-4" adds spacing between items

Start with flexbox for simple alignment, then learn grid when you need more complex layouts.`,
    ],
  },

  {
    // CTA / buttons
    keywords: [
      "cta", "call to action", "button", "click", "signup", "sign up",
      "get started", "primary button", "link",
    ],
    responses: [
      `A **CTA (Call to Action)** is the button or link that tells your visitor what to do next. It's one of the most important elements on any page.

Good CTAs are:
- **Clear** — say exactly what happens when you click. "Start free trial" is better than "Click here".
- **Visible** — use your brand's accent color so it stands out from the rest of the page.
- **One per section** — don't put 4 buttons on the hero. Pick the most important action and make that the focus.

Examples of strong CTA copy:
- "Start for free" (removes friction)
- "See how it works" (low commitment)
- "Get early access" (creates exclusivity)

Weak CTA copy: "Submit", "Click here", "Learn more" (on its own with no context).`,
    ],
  },

  {
    // Greetings
    keywords: ["hello", "hi", "hey", "good morning", "howdy", "sup", "start"],
    responses: [
      "Hey! Welcome. I'm here to help you learn web design from scratch — no coding experience needed. Try asking me about the parts of a website, where to find colors, or anything else you're curious about.",
      "Hi there! Ready to learn some web design basics? You can ask me about things like fonts, colors, layouts, or where to find inspiration. Just type your question.",
    ],
  },

  {
    // Thanks
    keywords: ["thank", "thanks", "appreciate", "helpful", "that helps", "great"],
    responses: [
      "You're welcome! Feel free to ask anything else — no question is too basic.",
      "Glad that helped! Web design has a lot of small concepts that add up fast. Keep asking.",
      "Happy to help. What else would you like to understand?",
    ],
  },
];

// Fallback replies when nothing matches
const FALLBACK_RESPONSES = [
  "That's a great question. Could you give me a bit more detail about what you're trying to learn? The more specific you are, the better I can help.",
  "I want to make sure I give you the most useful answer. Can you tell me a bit more about what you're working on or what you're curious about?",
  "Interesting! Here's my suggestion: start with the simplest version of what you want to build, then ask specific questions as you go. What part are you most unsure about right now?",
  "Good question. Web design has a lot of moving parts, so it helps to focus on one thing at a time. What specifically are you trying to figure out?",
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function simulatedDelay(): Promise<void> {
  const ms = 700 + Math.random() * 800;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

// ── Main export ───────────────────────────────────────────────────────────────

/**
 * getFakeAIResponse
 *
 * Given a user's message, waits a short delay then returns
 * a response string matched to the message topic.
 */
export async function getFakeAIResponse(userMessage: string): Promise<string> {
  await simulatedDelay();

  const lower = userMessage.toLowerCase();

  for (const pattern of RESPONSE_PATTERNS) {
    const matched = pattern.keywords.some((kw) => lower.includes(kw));
    if (matched) {
      return pickRandom(pattern.responses);
    }
  }

  return pickRandom(FALLBACK_RESPONSES);
}
