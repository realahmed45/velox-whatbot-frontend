/**
 * Botlify documentation content.
 *
 * Structured so the Docs page can render a sidebar, in-page search, and anchored
 * sections from one source of truth. Each section has an id (anchor), a title,
 * an optional short summary, and `blocks` (the body).
 *
 * Block types:
 *   { p: "..." }                 paragraph (supports **bold** and `code`)
 *   { h: "..." }                 sub-heading
 *   { list: ["...", ...] }       bullet list
 *   { steps: ["...", ...] }      numbered steps
 *   { note: "...", tone }        callout (tone: info | warn | tip)
 *   { table: { head:[], rows:[[]] } }   simple table
 *   { code: "..." }              monospace block
 */

export const DOC_GROUPS = [
  {
    group: "Getting started",
    sections: [
      {
        id: "overview",
        title: "What is Botlify",
        summary: "The AI channel manager for hotels: channel sync plus AI guest messaging.",
        blocks: [
          {
            p: "Botlify is the AI channel manager for hotels. It keeps your rooms, rates and availability in sync across **Booking.com, Airbnb, Trip.com and Expedia** on one calendar, and its AI answers guest messages **inside your Booking.com and Airbnb inboxes**, 24/7, in the guest's own language. AI replies on Expedia and Trip.com are coming soon.",
          },
          { h: "What you get" },
          {
            list: [
              "**Channel sync** — rates, availability and reservations kept in step with Booking.com, Airbnb, Trip.com and Expedia through a certified channel-manager connection.",
              "**AI guest messaging** — Booking.com ✓ Airbnb ✓ Expedia (coming soon) Trip.com (coming soon). Fast, accurate replies inside the inbox, written from your hotel's real details.",
              "**One calendar** — a sale on any site closes the room on every other site, so you never double-book.",
              "**Train your AI** — a short list of questions about your hotel, answered in your own words.",
            ],
          },
          {
            note: "Botlify charges a flat monthly plan. There are no per-booking fees of any kind.",
            tone: "tip",
          },
        ],
      },
      {
        id: "quickstart",
        title: "Quick start",
        summary: "From sign-up to your first AI reply in about ten minutes.",
        blocks: [
          {
            steps: [
              "**Create your account** and confirm your email.",
              "**Pick a plan** — Starter, Pro or Business, by your number of rooms. Every plan starts with a 3-day free trial (card required, charged by Creem after the trial).",
              "**Set up your hotel** — type in your rooms and prices, or import them from a booking site you're already on.",
              "**Connect your booking sites** in Settings → Channels with your hotel ID for each site.",
              "**Train your AI** — answer the must-have questions in Train AI, then try it in the Test tab.",
            ],
          },
        ],
      },
    ],
  },
  {
    group: "Your hotel",
    sections: [
      {
        id: "property",
        title: "Property and rooms",
        summary: "The details your AI and your calendar are built from.",
        blocks: [
          {
            p: "Open **Settings → Property & rooms** to edit your hotel's name, address, check-in and check-out times, house rules, photos and room types.",
          },
          { h: "Room types" },
          {
            list: [
              "One room type per kind of room (e.g. “Deluxe Double, Garden View”), with how many of those rooms you have.",
              "A nightly price for every room type, the bed setup, size and max guests.",
              "At least one photo per room type.",
            ],
          },
          {
            note: "Your plan covers a number of rooms: Starter up to 10, Pro up to 30, Business up to 60. Botlify tells you when adding rooms would go over, and what to upgrade to.",
            tone: "info",
          },
        ],
      },
      {
        id: "calendar",
        title: "Calendar and bookings",
        summary: "Every reservation from every booking site, in one place.",
        blocks: [
          {
            p: "Reservations from Booking.com, Airbnb, Trip.com and Expedia arrive on one calendar automatically. When a room sells on one site, Botlify closes it on all the others.",
          },
          {
            list: [
              "**Bookings** lists every reservation with its source, dates, guest and status.",
              "**Calendar** shows availability per room type, day by day.",
              "You can add a booking by hand (e.g. a phone booking) and it closes the room everywhere too.",
            ],
          },
        ],
      },
    ],
  },
  {
    group: "Booking sites",
    sections: [
      {
        id: "connect",
        title: "Connecting booking sites",
        summary: "Booking.com, Airbnb, Trip.com and Expedia.",
        blocks: [
          { p: "Open **Settings → Channels**, choose a site and follow the steps. You only need your hotel ID for that site." },
          {
            table: {
              head: ["Site", "What you do", "Then"],
              rows: [
                ["Booking.com", "Enter your hotel ID, then approve the connection in the Booking.com extranet (Account → Connectivity provider)", "Botlify maps your rooms and goes live"],
                ["Expedia", "Enter your hotel ID, then choose the connectivity provider in Partner Central", "Botlify maps your rooms and goes live"],
                ["Airbnb", "Log in to Airbnb once from the secure link to authorise", "Your listings connect"],
                ["Trip.com", "Enter your hotel ID", "Our team switches it on within a working day"],
              ],
            },
          },
          {
            note: "Starter includes 2 booking sites, Pro up to 5 and Business all 6 (Booking.com, Airbnb, Expedia, Trip.com, Agoda, Hostelworld). Extra sites are $10/month each.",
            tone: "tip",
          },
        ],
      },
    ],
  },
  {
    group: "Your AI",
    sections: [
      {
        id: "train",
        title: "Train your AI",
        summary: "Teach it about your hotel once.",
        blocks: [
          { p: "**Train AI** has six tabs:" },
          {
            list: [
              "**Start here** — how ready your AI is and what to do next.",
              "**Quick questions** — one question at a time, must-haves first.",
              "**All answers** — search, edit, add or delete any question.",
              "**Contacts** — who the AI points guests to, and who stays private.",
              "**AI rules** — how it behaves in tricky moments.",
              "**Test** — write like a guest and see the reply. Nothing is sent to anyone.",
            ],
          },
        ],
      },
      {
        id: "messages",
        title: "Guest messages",
        summary: "Where the AI answers, and how you stay in control.",
        blocks: [
          {
            p: "Messages from guests on Booking.com and Airbnb appear in **Messages**. The AI replies inside the same booking-site inbox, in the guest's language. Expedia and Trip.com sync your rooms, rates and bookings now; AI replies there are coming.",
          },
          {
            list: [
              "Switch AI replies on or off in **Settings → AI assistant**.",
              "Take over any conversation with one tap; the AI steps back.",
              "Anything the AI isn't sure about is handed to you.",
            ],
          },
        ],
      },
    ],
  },
  {
    group: "Account",
    sections: [
      {
        id: "plans",
        title: "Plans and billing",
        summary: "Three plans, no booking fees.",
        blocks: [
          {
            table: {
              head: ["Plan", "Monthly", "Yearly", "Rooms", "Booking channels", "Staff logins"],
              rows: [
                ["Starter", "$49", "$490", "Up to 10", "2", "1"],
                ["Pro", "$89", "$890", "Up to 30", "Up to 5", "3"],
                ["Business", "$139", "$1,390", "Up to 60", "All 6", "Unlimited"],
              ],
            },
          },
          {
            list: [
              "Every plan starts with a 3-day free trial. Your card is charged by **Creem** when the trial ends; cancel before then and you pay nothing.",
              "Yearly billing gives you 2 months free.",
              "Extra booking channel on Starter: $10/month each.",
              "60+ rooms or several properties: contact us for custom pricing.",
            ],
          },
          { p: "Manage your plan, payment method and invoices in **Settings → Billing**." },
        ],
      },
      {
        id: "team",
        title: "Team",
        summary: "Invite staff and choose what they see.",
        blocks: [
          {
            p: "Invite staff from **Settings → Team** and pick their permissions. Starter includes 1 login, Pro 3 logins and Business unlimited logins.",
          },
        ],
      },
      {
        id: "support",
        title: "Support",
        summary: "We're here to help.",
        blocks: [
          { p: "Email **contactus@botlify.site**. We usually reply within one working day." },
        ],
      },
    ],
  },
];
