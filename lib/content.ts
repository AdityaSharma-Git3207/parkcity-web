/**
 * All page copy lives here. Edit text in this file; you should not need to
 * touch any JSX to change wording.
 *
 * Honesty rules for anyone editing:
 * - No invented stats, user counts, ratings, testimonials or press logos.
 * - No store badges until real store listings exist.
 * - Only describe features the app actually has.
 * - Never show internal source names (for example the raw Google source key).
 */

export const content = {
  meta: {
    title: "ParkCity: Circle less. Park sooner.",
    titleTemplate: "%s · ParkCity",
    description:
      "ParkCity shows parking near your destination in Bengaluru, with free slots where a spot shares them and an honest label for how sure we are about each one. Owners can list their own parking space.",
    ogAlt: "ParkCity: Circle less. Park sooner.",
  },

  nav: {
    brand: "ParkCity",
    homeLabel: "ParkCity home",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    mainLabel: "Primary",
    footerLabel: "Footer",
    skipLink: "Skip to content",
    // Section ids are the zones of the lot (see app/page.tsx).
    links: [
      { label: "How it works", href: "/#find" },
      { label: "Verification", href: "/#bays" },
      { label: "List your space", href: "/#your-space" },
      { label: "FAQ", href: "/#faq" },
    ],
    cta: "Get the app",
  },

  hero: {
    eyebrow: "Now in Bengaluru",
    // Two lines, one sentence each.
    titleLines: ["Circle less.", "Park sooner."],
    subtitle:
      "ParkCity shows parking near where you're going. Every spot shows how well it's confirmed, and free slots appear when a spot shares them. Free for drivers right now.",
  },

  // Zone 2: a car loops the block, then goes straight to a free bay.
  // Feelings only: no numbers, no stats.
  circling: {
    eyebrow: "The problem",
    title: "The last few minutes are the worst.",
    beats: [
      {
        title: "You're nearly there.",
        body: "The place is right in front of you. A spot isn't.",
      },
      {
        title: "Round the block. Again.",
        body: "Is that one open? Is it full? What does it cost? Usually you find out only after you've turned in.",
      },
      {
        title: "Or go straight to a spot.",
        body: "See parking around your destination before you arrive, and drive to one you've already looked at.",
      },
    ],
  },

  // Zone 3: a car follows a route through the three steps.
  find: {
    eyebrow: "How it works",
    title: "Three stops to a spot.",
    steps: [
      {
        title: "Search your destination",
        body: "Type where you're going, or turn on location to see parking near you.",
      },
      {
        title: "Compare spots",
        body: "See the hourly rate when we have it, free slots when the spot shares them, and how each spot is verified.",
        chips: ["Hourly rate", "Free slots", "Verification"],
      },
      {
        title: "Get directions",
        body: "Pick a spot and open the route in Google Maps with one tap.",
      },
    ],
    stepLabel: "Stop",
    extrasLabel: "Also in the app",
    extras: ["Saved spots", "Parking timer and reminder", "Parking history", "Report wrong info"],
  },

  // Zone 4: a row of bays stamps into the three real verification tones.
  // Badge labels are the app's own. Never say who performs field checks.
  bays: {
    eyebrow: "Trust and verification",
    title: "Every spot tells you how sure we are.",
    lead: "ParkCity labels each spot so you know what you're looking at before you drive there.",
    tiers: [
      {
        tone: "verified" as const,
        badges: ["Field verified", "Owner confirmed"],
        title: "Confirmed",
        body: "The details for this spot have been confirmed. Field verified means they were checked at the location. Owner confirmed means the spot's owner provided them.",
      },
      {
        tone: "community" as const,
        badges: ["Community reported"],
        title: "Reported by drivers",
        body: "Several drivers reported the same thing about this spot, such as a corrected price, so we updated it.",
      },
      {
        tone: "unconfirmed" as const,
        badges: ["Google · Unconfirmed"],
        title: "Not confirmed yet",
        body: "This spot comes from Google map data and nobody has confirmed its details. Treat the price and hours as a guide, and check when you arrive.",
      },
    ],
    upgradeTitle: "How a spot gets confirmed",
    upgrade: [
      "Owners claim their spot with three photos taken at the location, and the claim is reviewed.",
      "Drivers report wrong prices, closures and wrong locations. When several reports agree, the spot is updated.",
      "Confirmed spots are shown higher in your results.",
    ],
  },

  // Zone 5 (dusk): an owner's space comes together, then is stamped
  // "reviewed before drivers see it". Say that about review and nothing
  // more. No money, earnings or payout wording or imagery.
  yourSpace: {
    eyebrow: "For parking owners",
    title: "Have a parking space that sits empty?",
    lead: "List it on ParkCity so drivers nearby can find it. You set the details.",
    stepLabel: "Step",
    steps: [
      {
        title: "Mark your space",
        body: "Add the address, or use your current location.",
      },
      {
        title: "Show the way in",
        body: "Add up to three photos of the entrance and the parking area.",
      },
      {
        title: "Set the details",
        body: "The number of spaces, your hours and your hourly rate.",
      },
      {
        title: "Submit it",
        body: "Listings are reviewed before drivers see them.",
      },
    ],
    // The stamp on the drawing. Decorative; the step above says the same.
    stamp: { title: "Reviewed", note: "before drivers see it" },
    more: [
      {
        title: "Keep it current",
        body: "Update your free slots from My Listings whenever they change.",
      },
      {
        title: "Already see your parking in ParkCity?",
        body: "Claim it. Take three photos at the spot (entry, signage and a wide shot) with your location on, and add your ownership details. Claims are reviewed before anything changes.",
      },
      {
        title: "Where to find it",
        body: "In the app, open Profile and tap List a Parking Spot.",
      },
    ],
    note: "ParkCity doesn't process parking payments in the app.",
  },

  // Zone 6 (night): the exit ticket. The ticket holds the real action.
  download: {
    eyebrow: "Get ParkCity",
    title: "Park closer, with less guessing.",
    // The perforated stub on the ticket.
    stub: "ParkCity · Android · Bengaluru",
    available: {
      body: "ParkCity is available for Android as a direct download.",
      button: "Download for Android",
      // Hero ticket button: small line above, big line below.
      ticketKicker: "Direct download · APK",
      ticketLabel: "Download for Android",
      note: "An APK file, not a Play Store link. Android may ask you to allow the install.",
    },
    comingSoon: {
      body: "The app isn't available to download yet. Join the waitlist and we'll email you when it is.",
      button: "Coming soon: join the waitlist",
      ticketKicker: "Coming soon",
      ticketLabel: "Join the waitlist",
      // True with JavaScript (the waitlist form) and without (the mailto).
      note: "We'll email you about ParkCity.",
    },
    waitlistEmail: {
      subject: "ParkCity waitlist",
      body: "Hi ParkCity team,\n\nPlease let me know when the app is available to download.\n\nThanks!",
    },
    navComingSoon: "Join waitlist",
  },

  // The waitlist form ("Take a ticket"), opened by every "Join waitlist"
  // button while NEXT_PUBLIC_DOWNLOAD_URL is empty. Honesty: no counts, no
  // queue position, no ticket number, no launch date. The only promise is
  // that we'll email them about ParkCity.
  waitlist: {
    title: "Take a ticket",
    intro: "Join the ParkCity waitlist and we'll email you about ParkCity.",
    machine: "ParkCity · Waitlist",
    // The machine's display (decorative; the form itself says the same).
    display: {
      printing: "Printing ticket",
      ready: "Fill in your ticket",
      sending: "Sending",
      saved: "Ticket saved", // shown only after the server confirmed the save
      done: "Barrier open",
      error: "Not saved",
    },
    close: "Close",
    stub: "ParkCity · Waitlist",
    role: {
      legend: "Which bay are you?",
      options: [
        { value: "driver" as const, label: "Driver", hint: "I need parking" },
        { value: "owner" as const, label: "Space owner", hint: "I have a space" },
        { value: "both" as const, label: "Both", hint: "A bit of each" },
      ],
    },
    email: { label: "Email", placeholder: "you@example.com" },
    name: { label: "Name", optional: "Optional", hint: "First name is enough." },
    city: {
      legend: "City",
      bengaluru: "Bengaluru",
      other: "Other city",
      otherLabel: "Which city?",
      // Why we ask: a demand signal. No promise to launch anywhere.
      note: "ParkCity is only in Bengaluru right now. Your city tells us where people want it.",
    },
    consent: {
      text: "I agree to ParkCity contacting me about availability.",
      privacyBefore: "See the",
      privacyLink: "Privacy Policy",
      newTab: "(opens in a new tab)",
    },
    honeypot: "Leave this field empty",
    submit: "Print my ticket",
    sending: "Printing…",
    errors: {
      emailRequired: "Enter your email address.",
      emailInvalid: "That email address doesn't look right. Check it and try again.",
      nameTooLong: "Keep your name under 80 characters.",
      cityRequired: "Tell us which city you're in.",
      cityTooLong: "Keep the city under 80 characters.",
      consentRequired: "Tick the box so we can email you.",
      // General errors. The form keeps everything they typed.
      unavailable: "We couldn't save your ticket just now. Nothing was saved.",
      offline: "We couldn't reach ParkCity. Check your connection and try again.",
      tooFast: "That was quicker than we expected. Please try again.",
      retry: "Try again",
      mailtoBefore: "Or",
      mailto: "email us instead",
    },
    success: {
      stamp: "On the list",
      admit: "Admit one",
      title: "You're on the list.",
      body: "We'll email you about ParkCity.",
      done: "Done",
      // "Admit one · <role> · <city>". No ticket number, no queue position.
      roles: { driver: "Driver", owner: "Space owner", both: "Driver and owner" },
    },
  },

  // Only what's true today: no claims about other apps, no promises about
  // future features.
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered",
    items: [
      {
        q: "Is ParkCity free?",
        a: "Free for drivers right now.",
      },
      {
        q: "Which cities does ParkCity cover?",
        a: "Only Bengaluru right now.",
      },
      {
        q: "What does “Google · Unconfirmed” mean?",
        a: "The spot comes from Google map data and nobody has confirmed its details yet. Treat the price and hours as a guide, and check when you arrive. Field verified and Owner confirmed spots have confirmed details; Community reported means several drivers reported the same thing.",
      },
      {
        q: "How do I list my parking space?",
        a: "In the app, open Profile and tap List a Parking Spot. Add the address, photos, number of spaces, hours and your hourly rate, then submit it. Listings are reviewed before drivers see them.",
      },
      {
        q: "Is ParkCity on iPhone?",
        a: "Android only for now.",
      },
      {
        q: "What if a spot's information is wrong?",
        a: "Open the spot and tap Report an issue. Pick what's wrong (incorrect pricing, permanently closed, incorrect location, unsafe, or other) and add a photo if you like. You need to be signed in. When several drivers report the same thing, the spot is updated.",
      },
    ],
  },

  footer: {
    tagline: "Intelligence in every space.",
    byline: "A product of",
    privacy: "Privacy",
    terms: "Terms",
    rights: "ParkCity",
    backToTop: "Back to top",
    // The huge faint wordmark (decorative, aria-hidden).
    wordmark: "PARKCITY",
  },

  legal: {
    privacy: {
      title: "Privacy Policy",
      description: "What data ParkCity collects, why we use it, who processes it, how long we keep it, and your choices and rights.",
    },
    terms: {
      title: "Terms and Conditions",
      description: "The terms for using the ParkCity Android app and website, including parking, listings, payments and your content.",
    },
    deleteAccount: {
      title: "Delete your account",
      description: "How to delete your ParkCity account in the app or by email, what is deleted and what is kept.",
    },
  },
} as const;

export type Tone = "verified" | "community" | "unconfirmed";
