/**
 * seoPages — content for Botlify's indexable marketing pages.
 *
 * SEO_PAGES: one entry per data-driven landing page, rendered by
 * src/pages/seo/SeoLandingPage.jsx. Copy rules: real product facts only —
 * no invented statistics, customers, testimonials or awards. Botlify today:
 * channel sync with Booking.com, Airbnb, Trip.com and Expedia through a
 * certified channel-manager connection, AI guest messaging inside those
 * inboxes, three flat plans, a 3-day trial, no booking fees.
 *
 * PAGE_SEO: titles/descriptions for the hand-built public pages.
 * FOOTER_SEO_LINKS: the pages worth linking from the marketing footer.
 */

import { AGENT_DEAL } from "@/config/agentProgram";

const PLANS_LINE =
  "Starter is $49 a month for up to 10 rooms and 2 booking sites, Pro is $89 for up to 30 rooms and 5 booking sites, and Business is $139 for up to 60 rooms and all 6 sites. Yearly billing gives you 2 months free.";

export const SEO_PAGES = [
  {
    path: "/features",
    title: "Features — Botlify, the AI channel manager for hotels",
    description:
      "Channel sync for Booking.com, Airbnb, Expedia and Trip.com, an AI that answers your Booking.com and Airbnb guests in every language, one calendar and a clean dashboard. See every Botlify feature.",
    kicker: "Features",
    h1: "Everything a hotel needs to sell rooms and answer guests",
    intro:
      "Botlify combines a channel manager and an AI guest assistant in one product. Your rooms, rates and availability stay in step across the big booking sites, and every Booking.com and Airbnb guest message gets a fast, accurate reply.",
    sections: [
      { title: "Channel sync", body: "Connect Booking.com, Airbnb, Trip.com and Expedia. A booking on one site closes the room everywhere else, so you never double-book.", bullets: ["Rooms, rates and availability in sync", "Reservations land on one calendar", "Connect with just your hotel ID"] },
      { title: "AI guest messaging", body: "The AI reads each guest message inside the booking site's inbox and replies with your hotel's real details: check-in times, parking, breakfast, policies.", bullets: ["Replies in the guest's own language", "Works day and night", "Hands over to you when it should"] },
      { title: "Train it in minutes", body: "Answer a short list of guest questions in your own words, add contacts and rules, then test the AI in a private chat before guests ever see it." },
      { title: "One dashboard", body: "Today's arrivals and departures, who's in house, messages that need you and the status of every booking site, on one screen." },
      { title: "Team logins", body: "Invite staff with their own logins and choose what each person can see." },
    ],
    faqs: [
      { q: "Which booking sites does Botlify connect?", a: "Booking.com, Airbnb, Trip.com and Expedia." },
      { q: "Does Botlify take a commission on bookings?", a: "No. You pay a flat monthly plan. The booking sites charge their own commission as usual; Botlify adds nothing on top." },
      { q: "Is there a free trial?", a: "Yes, every plan starts with a 3-day free trial." },
    ],
    related: ["/channel-manager", "/ai-guest-messaging", "/pricing"],
  },
  {
    path: "/channel-manager",
    title: "Hotel channel manager for Booking.com, Airbnb, Trip.com & Expedia | Botlify",
    description:
      "Botlify is a hotel channel manager that syncs rooms, rates and availability across Booking.com, Airbnb, Expedia and Trip.com, with an AI that answers your Booking.com and Airbnb guests.",
    kicker: "Channel manager",
    h1: "A channel manager that keeps every booking site in sync",
    intro:
      "Selling the same rooms on several booking sites is only safe when every site knows what's left. Botlify keeps them in step automatically, and adds an AI that answers guests on all of them.",
    sections: [
      { title: "No more double bookings", body: "When a room sells on one site, Botlify updates the availability on every other connected site straight away." },
      { title: "One calendar for every booking", body: "Reservations from Booking.com, Airbnb, Trip.com and Expedia arrive in one calendar with the guest, dates, room and source." },
      { title: "Rates in one place", body: "Set your nightly rates once in Botlify and push them to every connected site instead of logging into four extranets." },
      { title: "Simple connection", body: "Botlify connects through a certified channel-manager connection. For most sites you only enter your hotel ID and approve the connection in the site's own extranet." },
    ],
    faqs: [
      { q: "What is a channel manager?", a: "Software that keeps your rooms, rates and availability the same on every booking site you sell on, so a booking on one site closes the room on the others." },
      { q: "How long does it take to connect?", a: "You enter your hotel ID in Botlify; the booking site then asks you to approve the connection in its extranet. Approval times depend on the site." },
      { q: "How much does it cost?", a: PLANS_LINE },
    ],
    related: ["/booking-com-channel-manager", "/airbnb-channel-manager", "/trip-com-channel-manager", "/expedia-channel-manager"],
  },
  {
    path: "/ai-guest-messaging",
    title: "AI guest messaging for hotels — replies in every language | Botlify",
    description:
      "Botlify's AI answers guest messages inside your Booking.com and Airbnb inboxes 24/7, in the guest's language, using your hotel's real details.",
    kicker: "AI guest messaging",
    h1: "Answer Booking.com and Airbnb guests in seconds, in their language",
    intro:
      "Guests ask the same questions every day: early check-in, parking, breakfast, directions. Botlify's AI answers them inside the Booking.com and Airbnb inboxes, at any hour, so your team can focus on the stay itself.",
    sections: [
      { title: "Inside the booking site inbox", body: "Guests keep messaging where they booked. The AI replies right there on Booking.com and Airbnb, so nothing gets lost between apps." },
      { title: "Where it works", body: "AI guest messaging: Booking.com ✓ Airbnb ✓ Expedia (coming soon) Trip.com (coming soon)." },
      { title: "Your hotel's real answers", body: "The AI uses what you teach it: your check-in times, policies, facilities and contacts. When it doesn't know, it doesn't guess." },
      { title: "Any language", body: "A guest writing in Spanish, German, Chinese or Arabic gets a reply in that language." },
      { title: "You stay in control", body: "Switch AI replies on or off, set rules for tricky moments and let it hand a conversation to your team when needed." },
    ],
    faqs: [
      { q: "Which booking sites does the AI reply on?", a: "Booking.com and Airbnb today. Expedia and Trip.com sync your rooms, rates and bookings now; AI replies there are coming." },
      { q: "Will the AI make things up?", a: "It answers from the details you give it. If something isn't covered, it tells the guest the team will follow up." },
      { q: "Can I test it first?", a: "Yes. Train AI has a private test chat where you write like a guest and see the exact reply. Nothing is sent to anyone." },
    ],
    related: ["/ai-concierge-for-hotels", "/channel-manager", "/features"],
  },
  {
    path: "/booking-com-channel-manager",
    title: "Booking.com channel manager with AI guest replies | Botlify",
    description:
      "Connect Booking.com to Botlify to sync rooms, rates and availability, receive reservations on one calendar and let AI answer Booking.com guest messages.",
    kicker: "Booking.com",
    h1: "Run Booking.com from one calm dashboard",
    intro:
      "Booking.com is the biggest source of hotel bookings in many markets. Botlify keeps your Booking.com availability in sync with your other sites and answers your Booking.com guests for you.",
    sections: [
      { title: "Connect with your hotel ID", body: "Enter the hotel ID from your Booking.com extranet, then approve the connection in the extranet under connectivity provider. Botlify finishes the setup." },
      { title: "Availability that's always right", body: "A booking on Airbnb, Trip.com or Expedia closes the room on Booking.com straight away, and the other way round." },
      { title: "AI replies to Booking.com guests", body: "Questions sent through Booking.com messaging get a fast reply with your hotel's details." },
    ],
    faqs: [
      { q: "Where do I find my Booking.com hotel ID?", a: "It's the number shown at the top of your Booking.com extranet." },
      { q: "Do I need to change my Booking.com contract?", a: "No. You keep your own Booking.com account and contract; Botlify connects to it." },
      { q: "Which plan includes Booking.com?", a: "All plans. Starter includes 2 booking sites, Pro up to 5 and Business all 6." },
    ],
    related: ["/channel-manager", "/airbnb-channel-manager"],
  },
  {
    path: "/airbnb-channel-manager",
    title: "Airbnb channel manager for hotels and villas | Botlify",
    description:
      "Sync your Airbnb calendar with Booking.com, Trip.com and Expedia, and let Botlify's AI reply to Airbnb guest messages in any language, 24/7.",
    kicker: "Airbnb",
    h1: "Keep Airbnb in sync and every guest answered",
    intro:
      "Airbnb guests message a lot before and during their stay. Botlify syncs your Airbnb availability with your other booking sites and replies to Airbnb messages for you.",
    sections: [
      { title: "One-time authorisation", body: "Airbnb asks you to log in once to authorise the connection. After that, Botlify keeps availability and reservations in step." },
      { title: "No double bookings", body: "Rooms sold on Booking.com, Trip.com or Expedia close on Airbnb automatically." },
      { title: "AI that answers Airbnb messages", body: "Check-in questions, house rules, directions and requests get a quick reply with your details, in the guest's language." },
      { title: "Great for villas and boutique stays", body: "Whether you have one villa or a small hotel, Botlify gives you the same calendar and AI." },
    ],
    faqs: [
      { q: "Can Botlify reply to Airbnb messages?", a: "Yes. Airbnb guest messages arrive in Botlify and the AI replies inside the Airbnb conversation." },
      { q: "What does it cost?", a: PLANS_LINE },
    ],
    related: ["/for-villas", "/booking-com-channel-manager", "/ai-guest-messaging"],
  },
  {
    path: "/trip-com-channel-manager",
    title: "Trip.com channel manager for hotels | Botlify",
    description:
      "Connect Trip.com to Botlify to keep rooms, rates, availability and bookings in sync with Booking.com, Airbnb and Expedia.",
    kicker: "Trip.com",
    h1: "Reach Trip.com travellers without the extra work",
    intro:
      "Trip.com is strong with travellers from across Asia. Botlify adds Trip.com to the same calendar as your other sites, so selling there doesn't mean managing another extranet by hand.",
    sections: [
      { title: "Connected by our team", body: "Trip.com connections are switched on by the Botlify team, usually within a working day." },
      { title: "Shared availability", body: "Trip.com sells from the same inventory as Booking.com, Airbnb and Expedia, so a sale on any site closes the room on the rest." },
      { title: "AI replies: coming soon", body: "Today the AI replies inside Booking.com and Airbnb. Trip.com syncs your rooms, rates and bookings now; AI replies to Trip.com guests are coming." },
    ],
    faqs: [
      { q: "Which plan includes Trip.com?", a: "Every plan: you choose which sites to connect. Starter includes 2 sites, Pro 5 and Business all 6; extra sites are $10 a month each." },
      { q: "Do I need a Trip.com account?", a: "Yes. You keep your own Trip.com account; Botlify connects to it." },
    ],
    related: ["/channel-manager", "/expedia-channel-manager", "/worldwide-hotel-channel-manager"],
  },
  {
    path: "/expedia-channel-manager",
    title: "Expedia channel manager for hotels | Botlify",
    description:
      "Connect Expedia to Botlify to sync rooms, rates, availability and bookings with Booking.com, Airbnb and Trip.com.",
    kicker: "Expedia",
    h1: "Expedia, in step with every other site you sell on",
    intro:
      "Expedia brings travellers from the US, Europe and Australia. Botlify connects it to the same calendar as your other booking sites.",
    sections: [
      { title: "Connect from Partner Central", body: "Enter your Expedia hotel ID in Botlify, then choose Botlify's connectivity provider in Expedia Partner Central. Botlify finishes the mapping." },
      { title: "Availability everywhere", body: "A booking on Expedia closes the room on your other connected sites, and the other way round." },
      { title: "AI replies: coming soon", body: "Today the AI replies inside Booking.com and Airbnb. Expedia syncs your rooms, rates and bookings now; AI replies to Expedia guests are coming." },
    ],
    faqs: [
      { q: "Where is my Expedia hotel ID?", a: "In Expedia Partner Central." },
      { q: "Is there a booking fee?", a: "No. Botlify is a flat monthly plan with no booking fees." },
    ],
    related: ["/channel-manager", "/trip-com-channel-manager", "/booking-com-channel-manager"],
  },
  {
    path: "/ai-concierge-for-hotels",
    title: "AI concierge for hotels — 24/7 guest answers | Botlify",
    description:
      "An AI concierge that knows your hotel: check-in, parking, breakfast, policies and contacts. It answers your Booking.com and Airbnb guests, day and night.",
    kicker: "AI concierge",
    h1: "A concierge that never sleeps, trained on your hotel",
    intro:
      "Your best front-desk person knows every answer. Botlify's AI learns those answers from you once, then gives them to every Booking.com and Airbnb guest who asks, at any hour.",
    sections: [
      { title: "Learns from your words", body: "Answer the questions guests ask most, one at a time. The AI uses your answers, not generic text." },
      { title: "Knows who to contact", body: "Add reception, manager and other contacts, and decide which ones the AI may share." },
      { title: "Follows your rules", body: "Tell it what it should never promise and when to hand a conversation to you." },
      { title: "Test before guests see it", body: "A private test chat shows exactly how the AI would reply." },
    ],
    faqs: [
      { q: "How long does training take?", a: "Most hotels answer the must-have questions in one sitting. You can add more answers any time." },
      { q: "Does it replace my staff?", a: "It handles the repetitive questions so your team can focus on guests in front of them. It hands over anything it shouldn't handle." },
    ],
    related: ["/ai-guest-messaging", "/features", "/for-boutique-hotels"],
  },
  {
    path: "/for-boutique-hotels",
    title: "Channel manager & AI messaging for boutique hotels | Botlify",
    description:
      "Botlify gives boutique hotels one calendar for Booking.com, Airbnb, Trip.com and Expedia and an AI that answers your Booking.com and Airbnb guests with your hotel's personality.",
    kicker: "Boutique hotels",
    h1: "Big-hotel tools, sized for a boutique hotel",
    intro:
      "A boutique hotel lives on personal service and a small team. Botlify takes care of channel sync and the repetitive guest questions, so your team has time for the personal part.",
    sections: [
      { title: "Plans by room count", body: PLANS_LINE },
      { title: "Your voice in every reply", body: "The AI answers with the details and tone you teach it." },
      { title: "Staff logins", body: "Pro includes 3 logins and Business unlimited, each with their own permissions." },
    ],
    faqs: [
      { q: "Which plan suits a 20-room boutique hotel?", a: "Pro covers up to 30 rooms and up to 5 booking sites." },
      { q: "Can I try it first?", a: "Yes, there's a 3-day free trial on every plan." },
    ],
    related: ["/for-villas", "/for-guesthouses", "/pricing"],
  },
  {
    path: "/for-villas",
    title: "Villa channel manager with AI guest replies | Botlify",
    description:
      "Manage villa bookings from Airbnb, Booking.com, Trip.com and Expedia on one calendar and let AI answer your Airbnb and Booking.com guests about check-in, directions and house rules.",
    kicker: "Villas",
    h1: "Your villas on every booking site, without the juggling",
    intro:
      "Villas often sell on Airbnb and Booking.com at once. Botlify keeps both in sync and answers the questions villa guests always ask.",
    sections: [
      { title: "Starter fits small villa businesses", body: "Up to 10 units and 2 booking sites for $49 a month, with extra sites for $10 each." },
      { title: "House rules, answered", body: "Pets, parties, quiet hours, pool rules: teach the AI once and it answers every guest the same way." },
      { title: "Directions and arrival", body: "Villas can be hard to find. Teach the AI your directions and arrival steps and it shares them at the right time." },
    ],
    faqs: [
      { q: "I have three villas. Which plan?", a: "Starter covers up to 10 units. If you need more than 2 booking sites, add an extra site for $10 a month or choose Pro." },
      { q: "Can it handle different villas with different rules?", a: "Each unit is set up as a room type with its own details, and the AI uses the right details for each booking." },
    ],
    related: ["/airbnb-channel-manager", "/worldwide-hotel-channel-manager", "/for-boutique-hotels"],
  },
  {
    path: "/for-guesthouses",
    title: "Channel manager for guesthouses and homestays | Botlify",
    description:
      "An easy channel manager for guesthouses: sync Booking.com, Airbnb, Trip.com and Expedia and let AI answer your Booking.com and Airbnb guests while you look after the house.",
    kicker: "Guesthouses",
    h1: "Run your guesthouse from your phone, not four extranets",
    intro:
      "Guesthouse owners do everything themselves. Botlify keeps your booking sites in sync and answers guest messages, so you have fewer screens to check.",
    sections: [
      { title: "Simple setup", body: "Add your rooms and prices, connect your booking sites with your hotel IDs, and you're running." },
      { title: "Answers while you're busy", body: "The AI replies to guests in their language while you're cleaning, shopping or asleep." },
      { title: "Affordable", body: "Starter is $49 a month for up to 10 rooms, with no booking fees." },
    ],
    faqs: [
      { q: "Is Botlify hard to set up?", a: "No. The onboarding asks a few questions about your place, your rooms and prices, and photos." },
      { q: "Do I need a website?", a: "No. Botlify works with the booking sites you already use." },
    ],
    related: ["/for-hostels", "/for-villas", "/channel-manager"],
  },
  {
    path: "/for-hostels",
    title: "Channel manager & AI guest messaging for hostels | Botlify",
    description:
      "Sync hostel rooms across Booking.com, Airbnb, Trip.com and Expedia and let AI answer the questions Booking.com and Airbnb guests ask most, in their language.",
    kicker: "Hostels",
    h1: "More guests, more questions, one calm inbox",
    intro:
      "Hostels get a high volume of short questions from travellers around the world. Botlify answers them in each traveller's language and keeps your room types in sync across sites.",
    sections: [
      { title: "Multilingual by default", body: "Every guest gets a reply in the language they wrote in." },
      { title: "Room types in sync", body: "Dorms and private rooms keep their availability aligned across every connected site." },
      { title: "Plans by size", body: PLANS_LINE },
    ],
    faqs: [
      { q: "Can the AI answer late-arrival questions?", a: "Yes. Teach it your reception hours and late check-in process and it explains them to every guest." },
      { q: "We have more than 60 beds. Is there a plan?", a: "Plans are based on rooms or units. For more than 60, contact us for custom pricing." },
    ],
    related: ["/for-guesthouses", "/ai-guest-messaging", "/pricing"],
  },
  {
    path: "/worldwide-hotel-channel-manager",
    title: "Hotel channel manager for any country | Botlify",
    description:
      "Botlify works for hotels in every country: sync Booking.com, Airbnb, Trip.com and Expedia, add any other booking site, and answer Booking.com and Airbnb guests in their own language.",
    kicker: "Worldwide",
    h1: "One channel manager, for hotels in every country",
    intro:
      "Wherever your hotel is, your guests come from everywhere. Botlify keeps your booking sites in sync and replies to your Booking.com and Airbnb guests in their language, in your time zone and your currency.",
    sections: [
      { title: "Your currency, your time zone", body: "Set rates in the currency you work in. Replies and reminders follow your local time." },
      { title: "Any booking site", body: "Choose from Booking.com, Airbnb, Expedia, Trip.com, Agoda and Hostelworld." },
      { title: "Guests from everywhere", body: "Replies in English, Spanish, Chinese, Arabic, French, German and every other language guests write in." },
    ],
    faqs: [
      { q: "Does Botlify work in my country?", a: "Yes. Botlify works for hotels in any country that sell on online booking sites." },
      { q: "Can an agent help me set up?", a: "Yes. Botlify agents are in many countries. Enter your agent's code during setup." },
    ],
    related: ["/for-villas", "/trip-com-channel-manager"],
  },
  {
    path: "/about",
    title: "About Botlify — the AI channel manager for hotels",
    description:
      "Botlify helps small and mid-size hotels sell on every booking site and answer every guest, with a channel manager and AI assistant in one simple product.",
    kicker: "About",
    h1: "We help hotels spend less time on screens",
    intro:
      "Small and mid-size hotels sell on several booking sites and answer the same questions all day. Botlify puts channel sync and AI guest messaging in one simple product, so hotel teams can focus on their guests.",
    sections: [
      { title: "What we build", body: "A channel manager for Booking.com, Airbnb, Expedia and Trip.com, an AI that answers guests in their Booking.com and Airbnb inboxes, and a clean dashboard to run it all." },
      { title: "How we price", body: "Three flat plans by room count, a 3-day trial and no booking fees." },
      { title: "Where we work", body: "Everywhere. Botlify is built for hotels in every country, and our agents come from all over the world." },
      { title: "Get in touch", body: "Email contactus@botlify.site. We read every message." },
    ],
    faqs: [
      { q: "How can I become a Botlify agent?", a: "Open Become an agent and sign up for free, from any country. Agents earn a share of what Botlify earns from the hotels they sign." },
    ],
    related: ["/features", "/agents", "/contact"],
  },
];

export const seoPageByPath = (p) => SEO_PAGES.find((x) => x.path === p);

/** Head tags for the hand-built public pages. */
export const PAGE_SEO = {
  "/": {
    title: "Botlify — The AI channel manager for hotels",
    description:
      "The AI channel manager for hotels. Syncs Booking.com, Airbnb, Expedia and Trip.com, and answers your Booking.com and Airbnb guests 24/7.",
  },
  "/pricing": {
    title: "Pricing — Botlify plans from $49/month, no booking fees",
    description: `Three flat plans for hotels. ${PLANS_LINE} 3-day free trial, no booking fees.`,
  },
  "/agents": {
    title: "Become a Botlify agent — earn by signing hotels",
    description:
      `Bring hotels to Botlify from anywhere in the world and earn ${AGENT_DEAL}. Free to join.`,
  },
  "/guide": {
    title: "Getting started guide — Botlify",
    description: "How to set up Botlify: add your rooms, connect your booking sites, train your AI and go live.",
  },
  "/docs": {
    title: "Documentation — Botlify",
    description: "Botlify documentation: channel connections, AI training, bookings, calendar, team and billing.",
  },
  "/help": {
    title: "Help centre — Botlify",
    description: "Answers to common questions about Botlify's channel manager, AI guest messaging, plans and billing.",
  },
  "/contact": {
    title: "Contact Botlify",
    description: "Questions about Botlify, custom pricing for 60+ rooms or a demo? Get in touch with the Botlify team.",
  },
  "/privacy": {
    title: "Privacy policy — Botlify",
    description: "How Botlify collects, uses and protects personal data.",
  },
  "/terms": {
    title: "Terms of service — Botlify",
    description: "The terms that apply when you use Botlify.",
  },
};

/** Links for the marketing footer (wired in by the footer owner). */
export const FOOTER_SEO_LINKS = [
  { label: "Channel manager", path: "/channel-manager" },
  { label: "AI guest messaging", path: "/ai-guest-messaging" },
  { label: "AI concierge", path: "/ai-concierge-for-hotels" },
  { label: "Booking.com", path: "/booking-com-channel-manager" },
  { label: "Airbnb", path: "/airbnb-channel-manager" },
  { label: "Trip.com", path: "/trip-com-channel-manager" },
  { label: "Expedia", path: "/expedia-channel-manager" },
  { label: "Boutique hotels", path: "/for-boutique-hotels" },
  { label: "Villas", path: "/for-villas" },
  { label: "Guesthouses", path: "/for-guesthouses" },
  { label: "Hostels", path: "/for-hostels" },
  { label: "Any country", path: "/worldwide-hotel-channel-manager" },
  { label: "About", path: "/about" },
];
