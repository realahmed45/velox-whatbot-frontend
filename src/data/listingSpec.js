/**
 * listingSpec — static content for the "Get listed" wizard: the booking sites a
 * brand-new hotel can join through Botlify, the facility vocabularies Booking.com
 * and Airbnb both understand, and the step-by-step go-live guide per site.
 */

export const LISTING_SITES = [
  {
    ota: "booking_com",
    name: "Booking.com",
    tint: "bg-[#003580] text-white",
    blurb: "The biggest source of hotel bookings in Bali. Commission is usually 15–18% per stay.",
    signupUrl: "https://join.booking.com/",
    review: "Booking.com checks new properties in 1–3 days (sometimes a video call or a letter with a PIN).",
    idHint: "Your hotel ID is the number at the top of the Booking.com extranet.",
    connect: "auto", // WuBook auto-connect from the hotel ID
  },
  {
    ota: "airbnb",
    name: "Airbnb",
    tint: "bg-[#FF385C] text-white",
    blurb: "Great for villas, guesthouses and boutique hotels. Host fee is about 3% (or ~15% host-only fee).",
    signupUrl: "https://www.airbnb.com/become-a-host",
    review: "Airbnb listings usually go live the same day once your ID is verified.",
    idHint: "Your listing ID is the number in the listing address: airbnb.com/rooms/123456.",
    connect: "auto",
  },
  {
    ota: "expedia",
    name: "Expedia",
    tint: "bg-[#1F2B6C] text-[#FFC94C]",
    blurb: "Expedia, Hotels.com and Vrbo in one listing. Strong with US, Australian and European travellers.",
    signupUrl: "https://join.expediapartnercentral.com/",
    review: "Expedia reviews new properties in about 2–5 working days.",
    idHint: "Your Expedia hotel ID is shown in Partner Central.",
    connect: "auto",
  },
  {
    ota: "trip_com",
    name: "Trip.com",
    tint: "bg-[#287DFA] text-white",
    blurb: "Trip.com (Ctrip) — strong with travellers from China, Korea and South-East Asia.",
    signupUrl: "https://ebooking.trip.com/",
    review: "Trip.com usually reviews new properties in 2–5 working days.",
    idHint: "Your Trip.com hotel ID is shown in the eBooking portal.",
    connect: "auto", // WuBook: our team switches it on within a working day
  },
  {
    hidden: true, // Agoda isn't one of the four channels we connect today
    ota: "agoda",
    name: "Agoda",
    tint: "bg-[#5C2D91] text-white",
    blurb: "Very strong for Asian travellers to Indonesia.",
    signupUrl: "https://ycs.agoda.com/en-us/signup",
    review: "Agoda usually approves new properties in 2–4 working days.",
    idHint: "Your Agoda property ID is in the YCS extranet.",
    connect: "team", // our team connects it
  },
];

export const siteByOta = (ota) => LISTING_SITES.find((s) => s.ota === ota);
/** Sites offered in the wizard (hidden ones only render for old saved rows). */
export const VISIBLE_LISTING_SITES = LISTING_SITES.filter((s) => !s.hidden);

/** The steps on each site's own signup, with the pack fields to paste at each one. */
export const GO_LIVE_STEPS = {
  booking_com: [
    { title: "Create your partner account", body: "Open join.booking.com and sign up with the hotel email below. Use the hotel's own email, not a personal one.", copy: ["contactEmail", "ownerName", "contactPhone"] },
    { title: "Property basics", body: "Choose your property type, then paste the name and address. Drop the map pin on your entrance.", copy: ["name", "address"] },
    { title: "Rooms and prices", body: "Add each room type with its beds, size, max guests and price.", copy: ["rooms"] },
    { title: "Facilities and services", body: "Tick the same facilities you ticked in Botlify, plus breakfast and parking.", copy: ["amenities"] },
    { title: "Photos", body: "Upload your photos, best one first. Download them from the Photos step in Botlify." },
    { title: "Description and policies", body: "Paste the description, then set check-in times, cancellation, children and pets.", copy: ["headline", "description", "policies"] },
    { title: "Legal and payment details", body: "Enter the legal name, licence (NIB) and bank details directly on Booking.com. Botlify never asks for your bank details.", copy: ["legalName", "licenseNumber"] },
    { title: "Open for bookings", body: "Accept the agreement and submit. Mark this step done in Botlify when you've submitted." },
  ],
  airbnb: [
    { title: "Sign up as a host", body: "Open airbnb.com/become-a-host and sign up with the hotel email below.", copy: ["contactEmail", "contactPhone"] },
    { title: "Describe your place", body: "For a hotel choose “Boutique hotel” or “Hotel”. Paste the address and set guests, bedrooms, beds and bathrooms for one room type.", copy: ["address", "rooms"] },
    { title: "Amenities and photos", body: "Tick your amenities and upload at least 5 photos, best one first.", copy: ["amenities"] },
    { title: "Title and description", body: "Paste the Airbnb title (max 50 characters) and the description.", copy: ["airbnbTitle", "description"] },
    { title: "Price and booking settings", body: "Set your nightly price. Turn on Instant Book and the new-listing discount to get your first reviews faster.", copy: ["rooms"] },
    { title: "House rules", body: "Paste your house rules and choose the cancellation policy.", copy: ["houseRulesText", "policies"] },
    { title: "Verify and publish", body: "Verify your ID and add a payout method on Airbnb, then publish. One room type is enough. Botlify can add the others once you're connected." },
  ],
  expedia: [
    { title: "Join Expedia Partner Central", body: "Open join.expediapartnercentral.com and sign up with the hotel email.", copy: ["contactEmail", "ownerName", "contactPhone"] },
    { title: "Property and contact details", body: "Paste the property name, address, legal name and tax details.", copy: ["name", "address", "legalName", "taxId"] },
    { title: "Rooms, rates and policies", body: "Add your room types and prices, then your policies.", copy: ["rooms", "policies"] },
    { title: "Photos and description", body: "Upload photos and paste the description.", copy: ["description", "amenities"] },
    { title: "Submit for review", body: "Accept the agreement and submit. Expedia will contact you to activate." },
  ],
  trip_com: [
    { title: "Join Trip.com eBooking", body: "Open ebooking.trip.com and register your property with the hotel email.", copy: ["contactEmail", "ownerName", "contactPhone"] },
    { title: "Property details", body: "Paste the name, address, legal name and description.", copy: ["name", "address", "legalName", "description"] },
    { title: "Rooms and rates", body: "Add your room types and prices.", copy: ["rooms"] },
    { title: "Photos, facilities and policies", body: "Upload photos, tick your facilities and set your policies.", copy: ["amenities", "policies"] },
    { title: "Submit", body: "Accept the agreement and submit. Trip.com will contact you to activate." },
  ],
  agoda: [
    { title: "Sign up on Agoda YCS", body: "Open ycs.agoda.com and register with the hotel email.", copy: ["contactEmail", "ownerName", "contactPhone"] },
    { title: "Property details", body: "Paste the name, address and description.", copy: ["name", "address", "description"] },
    { title: "Rooms and rates", body: "Add your room types and prices.", copy: ["rooms"] },
    { title: "Photos, facilities and policies", body: "Upload photos, tick your facilities, set your policies.", copy: ["amenities", "policies"] },
    { title: "Submit", body: "Accept the contract and submit for review." },
  ],
};

export const SITE_STATES = [
  { value: "not_started", label: "Not started" },
  { value: "account_created", label: "Account created" },
  { value: "submitted", label: "Submitted for review" },
  { value: "live", label: "Live on the site" },
  { value: "connected", label: "Connected to Botlify" },
];

export const PROPERTY_AMENITIES = [
  "Free WiFi", "Swimming pool", "Free parking", "Airport shuttle", "Restaurant", "Bar",
  "Room service", "24-hour front desk", "Air conditioning", "Garden", "Terrace", "Spa",
  "Massage", "Fitness centre", "Yoga", "Beachfront", "Family rooms", "Non-smoking rooms",
  "Laundry", "Breakfast available", "Shared kitchen", "Lift", "Wheelchair accessible",
  "Luggage storage", "Tour desk", "Scooter rental", "Car rental", "Bicycle rental",
  "BBQ facilities", "Daily housekeeping", "24-hour security", "CCTV", "Pet friendly",
  "Kids' club", "Currency exchange", "EV charging",
];

export const ROOM_AMENITIES = [
  "Air conditioning", "Private bathroom", "Hot water", "Bathtub", "Outdoor shower", "Balcony",
  "Terrace", "Private pool", "Pool view", "Garden view", "Sea view", "Mountain view",
  "Rice field view", "TV", "Minibar", "Refrigerator", "Kettle", "Coffee machine", "Safe",
  "Desk", "Wardrobe", "Hairdryer", "Toiletries", "Towels", "Bed linen", "Mosquito net",
  "Kitchenette", "Sofa", "Free WiFi",
];

export const BED_OPTIONS = [
  "1 king bed", "1 queen bed", "1 double bed", "2 single beds", "1 double + 1 single bed",
  "2 double beds", "1 king + 1 single bed", "Bunk beds",
];

export const CANCELLATION_OPTIONS = [
  { value: "flexible", label: "Flexible", body: "Free cancellation up to 1 day before arrival. Gets the most bookings." },
  { value: "moderate", label: "Moderate", body: "Free cancellation up to 5 days before arrival. A good default." },
  { value: "strict", label: "Strict", body: "Free up to 14 days before, then 50% charged." },
  { value: "non_refundable", label: "Non-refundable", body: "No refunds. Usually needs a cheaper price to sell." },
];

export const PROPERTY_TYPES = ["hotel", "villa", "guesthouse", "resort", "hostel", "apartment"];
