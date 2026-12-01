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

const PLANS_LINE =
  "Starter is $49 a month for up to 10 rooms and 2 booking channels, Pro is $89 for up to 30 rooms and all 4 channels, and Business is $139 for up to 60 rooms. Yearly billing gives you 2 months free.";

export const SEO_PAGES = [
  {
    path: "/features",
    title: "Features — Botlify, the AI channel manager for hotels",
    description:
      "Channel sync for Booking.com, Airbnb, Trip.com and Expedia, an AI that answers guests in every language, one calendar and a clean dashboard. See every Botlify feature.",
    kicker: "Features",
    h1: "Everything a hotel needs to sell rooms and answer guests",
    intro:
      "Botlify combines a channel manager and an AI guest assistant in one product. Your rooms, rates and availability stay in step across the big booking sites, and every guest message gets a fast, accurate reply.",
    sections: [
      { title: "Channel sync", body: "Connect Booking.com, Airbnb, Trip.com and Expedia. A booking on one site closes the room everywhere else, so you never double-book.", bullets: ["Rooms, rates and availability in sync", "Reservations land on one calendar", "Connect with just your hotel ID"] },
      { title: "AI guest messaging", body: "The AI reads each guest message inside the booking site's inbox and replies with your hotel's real details: check-in times, parking, breakfast, policies.", bullets: ["Replies in the guest's own language", "Works day and night", "Hands over to you when it should"] },
      { title: "Train it in minutes", body: "Answer a short list of guest questions in your own words, add contacts and rules, then test the AI in a private chat before guests ever see it." },
      { title: "One dashboard", body: "Today's arrivals and departures, who's in house, messages that need you and the status of every booking site, on one screen." },
      { title: "Get listed", body: "New hotel? A step-by-step wizard prepares everything Booking.com and Airbnb ask for and writes your listing text with AI." },
      { title: "Team logins", body: "Invite staff with their own logins and choose what each person can see." },
    ],
    faqs: [
      { q: "Which booking sites does Botlify connect?", a: "Booking.com, Airbnb, Trip.com and Expedia." },
      { q: "Does Botlify take a commission on bookings?", a: "No. You pay a flat monthly plan. The booking sites charge their own commission as usual; Botlify adds nothing on top." },
      { q: "Is there a free trial?", a: "Yes, every plan starts with a 3-day free trial." },
    ],
    related: ["/channel-manager", "/ai-guest-messaging", "/list-your-hotel", "/pricing"],
  },
  {
    path: "/channel-manager",
    title: "Hotel channel manager for Booking.com, Airbnb, Trip.com & Expedia | Botlify",
    description:
      "Botlify is a hotel channel manager that syncs rooms, rates and availability across Booking.com, Airbnb, Trip.com and Expedia, with an AI that answers your guests.",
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
      "Botlify's AI answers guest messages inside Booking.com, Airbnb, Trip.com and Expedia inboxes 24/7, in the guest's language, using your hotel's real details.",
    kicker: "AI guest messaging",
    h1: "Answer every guest message, in seconds, in their language",
    intro:
      "Guests ask the same questions every day: early check-in, parking, breakfast, directions. Botlify's AI answers them inside the booking site's own inbox, at any hour, so your team can focus on the stay itself.",
    sections: [
      { title: "Inside the booking site inbox", body: "Guests keep messaging where they booked. The AI replies right there, so nothing gets lost between apps." },
      { title: "Your hotel's real answers", body: "The AI uses what you teach it: your check-in times, policies, facilities and contacts. When it doesn't know, it doesn't guess." },
      { title: "Any language", body: "A guest writing in Spanish, German, Chinese or Bahasa Indonesia gets a reply in that language." },
      { title: "You stay in control", body: "Switch AI replies on or off, set rules for tricky moments and let it hand a conversation to your team when needed." },
    ],
    faqs: [
      { q: "Which inboxes does the AI answer?", a: "Guest messages from Booking.com, Airbnb, Trip.com and Expedia." },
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
      { title: "Not on Booking.com yet?", body: "The Get listed wizard prepares your property details, rooms, photos and listing text so you can sign up faster." },
    ],
    faqs: [
      { q: "Where do I find my Booking.com hotel ID?", a: "It's the number shown at the top of your Booking.com extranet." },
      { q: "Do I need to change my Booking.com contract?", a: "No. You keep your own Booking.com account and contract; Botlify connects to it." },
      { q: "Which plan includes Booking.com?", a: "All plans. Starter includes 2 booking channels, Pro and Business include all 4." },
    ],
    related: ["/channel-manager", "/airbnb-channel-manager", "/list-your-hotel"],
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
      { q: "I'm not on Airbnb yet. Can you help?", a: "Yes. Get listed prepares everything Airbnb asks for and walks you through publishing your listing." },
      { q: "What does it cost?", a: PLANS_LINE },
    ],
    related: ["/for-villas", "/booking-com-channel-manager", "/ai-guest-messaging"],
  },
  {
    path: "/trip-com-channel-manager",
    title: "Trip.com channel manager for hotels | Botlify",
    description:
      "Connect Trip.com to Botlify to keep availability in sync with Booking.com, Airbnb and Expedia and answer Trip.com guests with AI.",
    kicker: "Trip.com",
    h1: "Reach Trip.com travellers without the extra work",
    intro:
      "Trip.com is strong with travellers from across Asia. Botlify adds Trip.com to the same calendar as your other sites, so selling there doesn't mean managing another extranet by hand.",
    sections: [
      { title: "Connected by our team", body: "Trip.com connections are switched on by the Botlify team, usually within a working day." },
      { title: "Shared availability", body: "Trip.com sells from the same inventory as Booking.com, Airbnb and Expedia, so a sale on any site closes the room on the rest." },
      { title: "Guest messages answered", body: "Questions from Trip.com guests get a clear reply with your hotel's details." },
    ],
    faqs: [
      { q: "Which plan includes Trip.com?", a: "Pro and Business include all 4 channels. On Starter you can add a third or fourth channel for $10 a month each." },
      { q: "Do I need a Trip.com account?", a: "Yes. You keep your own Trip.com account; Botlify connects to it." },
    ],
    related: ["/channel-manager", "/expedia-channel-manager", "/bali-hotel-channel-manager"],
  },
  {
    path: "/expedia-channel-manager",
    title: "Expedia channel manager with AI replies | Botlify",
    description:
      "Connect Expedia to Botlify to sync rooms, rates and availability with Booking.com, Airbnb and Trip.com and answer Expedia guests automatically.",
    kicker: "Expedia",
    h1: "Expedia, in step with every other site you sell on",
    intro:
      "Expedia brings travellers from the US, Europe and Australia. Botlify connects it to the same calendar and AI as your other booking sites.",
    sections: [
      { title: "Connect from Partner Central", body: "Enter your Expedia hotel ID in Botlify, then choose Botlify's connectivity provider in Expedia Partner Central. Botlify finishes the mapping." },
      { title: "Availability everywhere", body: "A booking on Expedia closes the room on your other connected sites, and the other way round." },
      { title: "Guests answered", body: "Expedia guest questions get a fast reply with your hotel's details." },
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
      "An AI concierge that knows your hotel: check-in, parking, breakfast, policies and contacts. It answers guests on every booking site, day and night.",
    kicker: "AI concierge",
    h1: "A concierge that never sleeps, trained on your hotel",
    intro:
      "Your best front-desk person knows every answer. Botlify's AI learns those answers from you once, then gives them to every guest who asks, at any hour, on every booking site.",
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
      "Botlify gives boutique hotels one calendar for Booking.com, Airbnb, Trip.com and Expedia and an AI that answers guests with your hotel's personality.",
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
      { q: "Which plan suits a 20-room boutique hotel?", a: "Pro covers up to 30 rooms and all 4 booking channels." },
      { q: "Can I try it first?", a: "Yes, there's a 3-day free trial on every plan." },
    ],
    related: ["/for-villas", "/for-guesthouses", "/pricing"],
  },
  {
    path: "/for-villas",
    title: "Villa channel manager with AI guest replies | Botlify",
    description:
      "Manage villa bookings from Airbnb, Booking.com, Trip.com and Expedia on one calendar and let AI answer guest questions about check-in, directions and house rules.",
    kicker: "Villas",
    h1: "Your villas on every booking site, without the juggling",
    intro:
      "Villas often sell on Airbnb and Booking.com at once. Botlify keeps both in sync and answers the questions villa guests always ask.",
    sections: [
      { title: "Starter fits small villa businesses", body: "Up to 10 units and 2 booking channels for $49 a month, with extra channels for $10 each." },
      { title: "House rules, answered", body: "Pets, parties, quiet hours, pool rules: teach the AI once and it answers every guest the same way." },
      { title: "Directions and arrival", body: "Villas can be hard to find. Teach the AI your directions and arrival steps and it shares them at the right time." },
    ],
    faqs: [
      { q: "I have three villas. Which plan?", a: "Starter covers up to 10 units. If you need more than 2 booking channels, add an extra channel or choose Pro." },
      { q: "Can it handle different villas with different rules?", a: "Each unit is set up as a room type with its own details, and the AI uses the right details for each booking." },
    ],
    related: ["/airbnb-channel-manager", "/bali-hotel-channel-manager", "/for-boutique-hotels"],
  },
  {
    path: "/for-guesthouses",
    title: "Channel manager for guesthouses and homestays | Botlify",
    description:
      "An easy channel manager for guesthouses: sync Booking.com, Airbnb, Trip.com and Expedia and let AI answer guests while you look after the house.",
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
      "Sync hostel rooms across Booking.com, Airbnb, Trip.com and Expedia and let AI answer the questions backpackers ask most, in their language.",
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
    path: "/bali-hotel-channel-manager",
    title: "Channel manager for Bali hotels and villas | Botlify",
    description:
      "Botlify is built in Bali for Indonesian hotels and villas: sync Booking.com, Airbnb, Trip.com and Expedia and answer guests in English, Bahasa Indonesia and more.",
    kicker: "Bali & Indonesia",
    h1: "Built in Bali, for Bali's hotels and villas",
    intro:
      "Bali's hotels and villas welcome guests from all over the world. Botlify keeps your booking sites in sync and replies to every guest in their language, from Canggu to Ubud and beyond.",
    sections: [
      { title: "Local support, local consultants", body: "Botlify consultants visit hotels in person to help set up, and Business plans include done-for-you setup." },
      { title: "Rates in IDR or USD", body: "Set your rates in the currency you work in." },
      { title: "Guests from everywhere", body: "Replies in English, Bahasa Indonesia, Chinese, Korean, Russian and every other language guests write in." },
      { title: "New villa? Get listed", body: "The Get listed wizard helps brand-new properties get onto Booking.com and Airbnb, including licence details like NIB and NPWP." },
    ],
    faqs: [
      { q: "Do you work outside Bali?", a: "Yes. Botlify works for hotels anywhere; Bali and Indonesia are where we started." },
      { q: "Can a consultant help me set up?", a: "Yes. Ask during sign-up or enter your consultant's code in onboarding." },
    ],
    related: ["/for-villas", "/list-your-hotel", "/trip-com-channel-manager"],
  },
  {
    path: "/list-your-hotel",
    title: "List your new hotel on Booking.com and Airbnb | Botlify",
    description:
      "New hotel or villa? Botlify's Get listed wizard prepares everything Booking.com, Airbnb, Trip.com and Expedia ask for, writes your listing with AI and connects them when you're live.",
    kicker: "Get listed",
    h1: "Brand-new hotel? Get listed on the big booking sites",
    intro:
      "Many hotels have never been on a booking site. Botlify's Get listed wizard collects everything the sites ask for in one place, writes your listing text and guides you through each signup. Once a site approves you, Botlify connects it.",
    sections: [
      { title: "Everything in one place", body: "Business details, address and map pin, rooms, facilities, policies and photos, collected once." },
      { title: "AI-written listing text", body: "A headline, an Airbnb title, a description in English and Bahasa Indonesia, built from your facts only." },
      { title: "A guide for every site", body: "Step-by-step instructions with copy buttons for each field each site asks for." },
      { title: "Or let us do it", body: "Request done-for-you setup and our team or your consultant sets up the listings with you. The accounts are always in your hotel's name." },
    ],
    faqs: [
      { q: "Who owns the booking site accounts?", a: "You do. Accounts are always created in your hotel's name; Botlify never stores ID scans or bank details." },
      { q: "How long until I'm live?", a: "That depends on each site's review. Botlify shows the typical review time for each one." },
    ],
    related: ["/booking-com-channel-manager", "/airbnb-channel-manager", "/bali-hotel-channel-manager"],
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
      { title: "What we build", body: "A channel manager for Booking.com, Airbnb, Trip.com and Expedia, an AI that answers guests in their inboxes, and a clean dashboard to run it all." },
      { title: "How we price", body: "Three flat plans by room count, a 3-day trial and no booking fees." },
      { title: "Where we started", body: "Botlify started with hotels and villas in Bali, Indonesia, and works for hotels anywhere." },
      { title: "Get in touch", body: "Email contactus@botlify.site. We read every message." },
    ],
    faqs: [
      { q: "How can I become a Botlify consultant?", a: "Visit the Consultants page to apply. Consultants earn a share of what Botlify earns from the hotels they sign." },
    ],
    related: ["/features", "/consultants", "/contact"],
  },
];

export const seoPageByPath = (p) => SEO_PAGES.find((x) => x.path === p);

/** Head tags for the hand-built public pages. */
export const PAGE_SEO = {
  "/": {
    title: "Botlify — The AI channel manager for hotels",
    description:
      "Botlify syncs rooms, rates and availability across Booking.com, Airbnb, Trip.com and Expedia, and its AI answers every guest message inside those inboxes, 24/7.",
  },
  "/pricing": {
    title: "Pricing — Botlify plans from $49/month, no booking fees",
    description: `Three flat plans for hotels. ${PLANS_LINE} 3-day free trial, no booking fees.`,
  },
  "/consultants": {
    title: "Become a Botlify consultant — earn by signing hotels",
    description:
      "Help hotels get set up with Botlify and earn a share of what Botlify earns from every hotel you sign, for 12 months.",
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
  { label: "Bali hotels", path: "/bali-hotel-channel-manager" },
  { label: "List your hotel", path: "/list-your-hotel" },
  { label: "About", path: "/about" },
];
