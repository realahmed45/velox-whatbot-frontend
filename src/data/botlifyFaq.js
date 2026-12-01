/**
 * Botlify support-chat knowledge base.
 *
 * Powers the floating SupportChat widget on the public marketing pages.
 * Everything is matched and answered CLIENT-SIDE — there is no support API.
 *
 * To add an entry: append an object with
 *   id       — stable unique slug
 *   question — the canonical phrasing (also used for suggestion chips)
 *   keywords — lowercase terms/phrases we match the visitor's message against.
 *              Multi-word phrases score higher than single words.
 *   answer   — plain text. Use "\n\n" for paragraph breaks and lines starting
 *              with "• " for bullets; the widget renders both.
 *   chip     — optional short label used on the suggestion chips.
 */

export const SUPPORT_EMAIL = "contactus@botlify.site";

export const BOTLIFY_FAQ = [
  {
    id: "what-is-botlify",
    question: "What is Botlify?",
    chip: "What is Botlify?",
    keywords: ["what is botlify", "what does botlify do", "what do you do", "about botlify", "explain botlify", "what is this", "tell me about botlify", "overview"],
    answer:
      "Botlify is the AI channel manager for hotels.\n\nIt does two jobs that usually take two tools and a person:\n• Channel sync: your rooms, rates and availability stay in sync across Booking.com, Airbnb, Trip.com and Expedia, on one calendar.\n• AI guest messaging: the AI answers every guest message inside those booking-site inboxes, 24/7, in the guest's language.\n\nOne login, one calendar, one flat monthly plan.",
  },
  {
    id: "pricing",
    question: "How much does Botlify cost?",
    chip: "Pricing",
    keywords: ["how much does it cost", "how much", "what does it cost", "price", "pricing", "cost", "monthly fee", "subscription", "per month", "plan", "plans", "expensive", "yearly", "annual", "free trial", "trial", "starter", "pro", "business"],
    answer:
      "Three plans, chosen by your number of rooms:\n• Starter: $49/month (or $490/year). Up to 10 rooms, 2 booking channels, 1 login.\n• Pro: $89/month (or $890/year). Up to 30 rooms, all 4 channels, 3 logins, setup call.\n• Business: $139/month (or $1,390/year). Up to 60 rooms, all 4 channels, unlimited logins, done-for-you setup.\n\nYearly gives you 2 months free. Every plan has a 3-day free trial (card required). Need a 3rd channel on Starter? Add one for $10/month. More than 60 rooms? Contact us.",
  },
  {
    id: "booking-fees",
    question: "Do you charge per booking?",
    chip: "Any booking fees?",
    keywords: ["commission", "commissions", "booking fee", "booking fees", "per booking", "take a cut", "cut of", "percentage", "10%", "hidden fees", "extra fees"],
    answer:
      "No. Botlify never charges per booking.\n\nYou pay only your monthly or yearly plan. Booking.com, Airbnb, Trip.com and Expedia charge their own commission as usual, and Botlify adds nothing on top.",
  },
  {
    id: "which-otas",
    question: "Which booking sites do you connect to?",
    chip: "Which booking sites?",
    keywords: ["which otas do you connect to", "ota", "otas", "trip.com", "booking.com", "booking com", "airbnb", "expedia", "agoda", "traveloka", "channels", "channel manager", "connect booking", "sync", "two-way sync"],
    answer:
      "Booking.com, Airbnb, Trip.com and Expedia, through one certified channel-manager connection.\n\nThe sync is two-way: rooms, rates and availability go out, reservations come in. The moment a room sells on one site, it closes on the others, so double bookings stop.\n\nConnecting is simple: enter your hotel ID for each site and approve the connection in that site's extranet.",
  },
  {
    id: "messaging-channels",
    question: "Where does the AI answer guests?",
    chip: "Where does the AI reply?",
    keywords: ["which messaging channels", "messaging", "inbox", "ota inbox", "guest messages", "booking.com inbox", "airbnb inbox", "expedia inbox", "trip.com inbox", "where does the ai reply", "whatsapp", "tiktok", "instagram", "facebook", "telegram"],
    answer:
      "Inside the booking sites' own inboxes: Booking.com, Airbnb, Trip.com and Expedia. That's where your guests already message you.\n\nOnce a site is connected, the AI starts replying to its guest messages instantly, 24/7, in the guest's language. You see every conversation in your Botlify inbox and can take over any of them in one tap.",
  },
  {
    id: "get-listed",
    question: "I'm not on Booking.com or Airbnb yet. Can you help?",
    chip: "New to booking sites?",
    keywords: ["not listed", "new hotel", "get listed", "list my hotel", "create listing", "sign up booking.com", "new property", "never been on"],
    answer:
      "Yes. Open Get listed in your dashboard: fill in your hotel's details once, and Botlify prepares everything the booking sites ask for, writes your listing text with AI and gives you a step-by-step guide with copy buttons.\n\nPrefer not to do it yourself? Choose \"Do it for me\" and our team sets it up with you. The accounts are always in your hotel's name.",
  },
  {
    id: "onboarding",
    question: "How do I get started?",
    chip: "How do I get started?",
    keywords: ["how do i get started", "get started", "sign up", "signup", "register", "create account", "start", "begin", "onboarding", "setup", "set up"],
    answer:
      "1. Create your account and pick a plan (3-day free trial).\n2. Set up your hotel: rooms, prices and photos, or import them from a site you're already on.\n3. Connect your booking sites with your hotel IDs.\n4. Teach the AI about your hotel in Train AI.\n\nMost hotels are live in about ten minutes.",
  },
  {
    id: "setup-time",
    question: "How long does setup take?",
    chip: "Setup time",
    keywords: ["how long", "setup time", "how quick", "how fast", "minutes", "time to set up"],
    answer:
      "About ten minutes for the basics. Booking sites usually approve the connection within a day or two; Botlify finishes the rest automatically once they do.",
  },
  {
    id: "need-channel-manager",
    question: "Do I need a separate channel manager?",
    chip: "Need another channel manager?",
    keywords: ["need a channel manager", "separate channel manager", "do i need", "siteminder", "cloudbeds", "wubook", "other channel manager"],
    answer:
      "No. Botlify is the channel manager. Rooms, rates, availability and reservations sync through Botlify's own connection, so you don't need a second tool.",
  },
  {
    id: "replace-pms",
    question: "Does Botlify replace my PMS?",
    chip: "Replace my PMS?",
    keywords: ["pms", "replace pms", "property management", "front desk software", "opera", "replace my system"],
    answer:
      "For many small hotels, villas and guesthouses, yes: Botlify gives you one calendar, bookings, guest profiles and housekeeping status. Larger hotels can keep their PMS for front-desk operations and use Botlify for channel sync and AI messaging.",
  },
  {
    id: "ai-concierge",
    question: "How does the AI know what to say?",
    chip: "How the AI works",
    keywords: ["how does the ai work", "ai", "concierge", "how does it know", "train", "training", "accurate", "wrong answer", "mistake", "hallucinate"],
    answer:
      "It answers from what you teach it about your hotel in Train AI (check-in times, breakfast, parking, rules and so on) plus your live rooms, prices and availability.\n\nIf it isn't sure, it doesn't guess: it hands the conversation to you. You can test it any time in the Test tab without a guest seeing anything.",
  },
  {
    id: "consultants",
    question: "How does the consultant program work?",
    chip: "Consultant program",
    keywords: ["consultant", "consultants", "referral", "refer", "partner", "agent", "earn", "affiliate", "commission for referring"],
    answer:
      "Consultants sign hotels up to Botlify and earn 20% of what Botlify earns from each hotel they bring in, for 12 months.\n\nApply on the Consultants page. Once approved you get your own code and link. The Botlify team pays your commission by bank transfer every month.",
  },
  {
    id: "rooms-and-rates",
    question: "How do I manage rooms and rates?",
    chip: "Rooms & rates",
    keywords: ["rooms", "rates", "room types", "prices", "change price", "availability", "inventory", "calendar"],
    answer:
      "Add your room types with how many rooms you have of each and a nightly price. Change prices and availability in Botlify and they're pushed to every connected booking site.",
  },
  {
    id: "double-booking",
    question: "Will I get double bookings?",
    chip: "Double bookings?",
    keywords: ["double booking", "double-booking", "overbooking", "overbook", "two bookings same room"],
    answer:
      "That's exactly what channel sync prevents. When a room sells on one booking site, Botlify closes it on all the others within moments.",
  },
  {
    id: "guest-crm",
    question: "Do you keep guest profiles?",
    chip: "Guest profiles",
    keywords: ["guest crm", "guests", "guest profile", "crm", "guest history", "returning guest", "contacts"],
    answer:
      "Yes. One profile per guest across every booking site, with their stay history and notes, so your team can greet returning guests properly.",
  },
  {
    id: "data-security",
    question: "Is my data secure?",
    chip: "Security",
    keywords: ["secure", "security", "privacy", "data", "gdpr", "safe", "encryption", "password"],
    answer:
      "Your data is encrypted in transit, access is limited to your team's logins, and payments are handled by Creem, our payment provider, so Botlify never stores card details. Read our Privacy Policy for the details.",
  },
  {
    id: "cancel",
    question: "Can I cancel anytime?",
    chip: "Cancel anytime?",
    keywords: ["cancel", "cancellation", "stop", "unsubscribe", "contract", "refund", "notice period"],
    answer:
      "Yes, from Settings → Billing, in one click. No contract and no cancellation fee. Cancel during the 3-day trial and you pay nothing.",
  },
  {
    id: "contact-human",
    question: "Can I talk to a person?",
    chip: "Talk to a person",
    keywords: ["human", "person", "talk to someone", "support", "contact", "email", "help", "speak to", "call"],
    answer:
      "Of course. Email " + "contactus@botlify.site" + " and a real person will get back to you within a few hours. Pro and Business plans get priority support.",
  },
];

export const SUGGESTED_TOPIC_IDS = [
  "what-is-botlify",
  "pricing",
  "booking-fees",
  "which-otas",
  "get-listed",
  "onboarding",
];

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "but", "by", "can", "do", "does",
  "for", "from", "get", "has", "have", "how", "i", "if", "in", "is", "it",
  "its", "me", "my", "of", "on", "or", "our", "so", "that", "the", "their",
  "them", "then", "there", "these", "they", "this", "to", "was", "we", "what",
  "when", "where", "which", "who", "why", "will", "with", "you", "your",
]);

const normalize = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9%$.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/**
 * Terms distinctive enough that seeing one on its own is a confident signal —
 * a visitor typing just "tiktok" or "whatsapp" means that topic and nothing
 * else. Generic words ("plan", "cost") stay at the normal single-word weight
 * so they can't outrank a real phrase match.
 */
const STRONG_TERMS = new Set([
  "botlify", "inbox",
  "airbnb", "booking.com", "expedia", "agoda", "vrbo", "ota", "otas",
  "pms", "crm", "commission", "commissions", "pricing", "price", "refund",
  "cancel", "consultant", "consultants", "affiliate", "referral", "gdpr",
  "security", "secure", "privacy", "concierge",
  "chatbot", "onboarding", "housekeeping", "folio", "adr", "occupancy",
  "overbooking", "settlement", "ledger", "invoice", "statement",
  "traveloka", "tiket", "trip.com", "hostelworld", "marketer", "marketers",
]);

/**
 * Score one entry against a normalized query.
 * Multi-word keyword phrases are worth far more than single-word hits, so
 * "how much does it cost" beats a stray "cost" appearing elsewhere — but a
 * distinctive lone term still clears the confidence bar on its own.
 */
function scoreEntry(entry, query, queryWords) {
  let score = 0;

  for (const raw of entry.keywords) {
    const kw = normalize(raw);
    if (!kw) continue;
    const words = kw.split(" ");
    if (words.length > 1) {
      if (query.includes(kw)) score += 6 + words.length;
    } else if (queryWords.has(kw)) {
      if (STOP_WORDS.has(kw)) continue;
      score += STRONG_TERMS.has(kw) ? 5 : 2;
    }
  }

  // A near-verbatim question match is decisive.
  const q = normalize(entry.question);
  if (q && (query.includes(q) || q.includes(query))) score += 10;

  return score;
}

/**
 * Find the best-matching FAQ entry for a visitor message.
 * Returns { entry, score, confident } — `confident` gates the fallback reply.
 */
export function findAnswer(message) {
  const query = normalize(message);
  if (!query) return { entry: null, score: 0, confident: false };

  const queryWords = new Set(
    query.split(" ").filter((w) => w.length > 1 && !STOP_WORDS.has(w)),
  );

  let best = null;
  let bestScore = 0;
  for (const entry of BOTLIFY_FAQ) {
    const score = scoreEntry(entry, query, queryWords);
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  return { entry: best, score: bestScore, confident: bestScore >= 4 };
}

/** Look an entry up by id (used by the suggestion chips). */
export const getEntry = (id) => BOTLIFY_FAQ.find((e) => e.id === id) || null;

/** Reply used when nothing matched confidently. */
export const FALLBACK_ANSWER =
  "I'm not sure I have a good answer for that one — I only know the Botlify basics.\n\nTry one of the topics below, or email " +
  SUPPORT_EMAIL +
  " and a real person will get back to you within a few hours.";

export const WELCOME_MESSAGE =
  "Hi! I'm the Botlify assistant. Ask me anything about channel sync, AI guest messaging, pricing or setup — or pick a question below.";
