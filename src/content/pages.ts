/**
 * Editorial copy for the story-led pages. All names and suppliers are
 * fictional placeholders intended to be replaced.
 */

export const home = {
  hero: {
    eyebrow: "Fine dining · City Centre",
    heading: "An evening, considered.",
    supporting:
      "Seasonal ingredients. Precise technique. A dining room shaped around the moment.",
  },
  positioning: {
    eyebrow: "The idea",
    heading: "Nothing on the table by accident.",
    body: "AURELIA holds thirty-four seats. The menu is written each morning from what the season sends, cooked with European technique and served without ceremony for its own sake. Every element — the light, the linen, the pace of the evening — is set deliberately, then left alone.",
  },
  tasting: {
    eyebrow: "This season",
    heading: "Eight courses, one sitting.",
    body: "The tasting menu is the fullest expression of the kitchen. It changes as the ingredients do — what follows is the shape of an evening, not a contract.",
  },
  chef: {
    eyebrow: "The kitchen",
    heading: "Technique in service of the ingredient.",
    body: "The kitchen is led quietly. No theatre at the pass, no names above the door — a brigade that has cooked together long enough to say very little during service. The discipline is European; the larder is resolutely local.",
    quote: "If a dish needs explaining at the table, it isn't finished.",
  },
  dishes: {
    eyebrow: "Signatures",
    heading: "Dishes that stay on the menu because guests won't let them leave.",
    items: [
      {
        name: "Orkney scallop",
        line: "Raw, green apple, oyster leaf, warm butter",
        tint: "ivory",
      },
      {
        name: "Jerusalem artichoke",
        line: "Embers, aged parmesan, black truffle",
        tint: "brass",
      },
      {
        name: "Aged Hereford beef",
        line: "Charcoal, bone-marrow jus, charred onion",
        tint: "wine",
      },
    ],
  },
  room: {
    eyebrow: "The room",
    heading: "Warm darkness, low voices, candlelight on ceramic.",
    body: "Thirty-four covers under a low, dark ceiling. Tables are spaced for conversation, not capacity. Music stays beneath the level of speech, and the lights fall through the evening with the courses.",
  },
  privateDining: {
    eyebrow: "Private dining",
    heading: "One table, behind the glass.",
    body: "The Vault seats up to fourteen at a single oak table, with its own cellar wall and a menu written for the occasion.",
  },
  gift: {
    eyebrow: "Gifts",
    heading: "Give someone an evening.",
    body: "Gift experiences and monetary cards, presented properly and valid for twelve months.",
  },
} as const;

export const restaurantPage = {
  intro: {
    eyebrow: "The restaurant",
    heading: "A dining room shaped around the moment.",
    body: "AURELIA opened with one conviction: that luxury is attention, not ornament. The room, the menu and the service are all built to the same measure — considered, unhurried, precise.",
  },
  philosophy: {
    heading: "Restraint is the discipline.",
    body: "The kitchen works with European technique — stocks that take days, sauces finished to order, pastry measured to the gram — but the point is never the technique. A dish leaves the pass only when nothing more can be taken away from it.",
  },
  sourcing: {
    heading: "The larder comes first.",
    body: "The menu is written from what our growers, boats and farms actually have — not the other way round. Fish is landed on day boats and driven up overnight. Vegetables arrive with soil on them. Beef and lamb are aged in-house, on the bone.",
    suppliers: [
      { name: "A market garden in Kent", note: "Vegetables, herbs and edible flowers, picked to order" },
      { name: "Day boats on the Cornish coast", note: "Line-caught fish, landed and driven overnight" },
      { name: "A family farm in Herefordshire", note: "Native-breed beef, grass-fed and aged in-house" },
      { name: "A small dairy in Somerset", note: "Raw-milk cheese and cultured butter" },
    ],
    note: "Supplier names are placeholders — the working relationships behind them are what the page is for.",
  },
  chef: {
    heading: "The chef",
    body: "Our head chef trained in kitchens across France and northern Spain before coming home to British ingredients. The cooking carries both: continental discipline, local instinct. The brigade is small, senior and quiet.",
  },
  room: {
    heading: "The dining room",
    body: "Dark timber, hand-thrown ceramics, linen washed soft. The room holds thirty-four guests and no more — enough for warmth, few enough for silence when a course arrives.",
  },
} as const;

export const privateDiningPage = {
  intro: {
    eyebrow: "Private dining",
    heading: "The Vault.",
    body: "Behind a glass wall of resting wine sits a single oak table for fourteen. The Vault has its own entrance, its own pace and a menu written for the evening — nothing is lifted from the main room.",
  },
  capacity: [
    { label: "Seated dinner", value: "Up to 14 guests" },
    { label: "Whole-restaurant hire", value: "Up to 34 guests" },
    { label: "Standing aperitif", value: "Up to 20 guests" },
  ],
  occasions: [
    "Milestone birthdays and anniversaries",
    "Board dinners and client evenings",
    "Small wedding parties",
    "Wine dinners with the sommelier",
  ],
  bespoke: {
    heading: "A menu written for the occasion",
    body: "Private menus begin with a conversation. The kitchen builds around the season, your guests' requirements and the shape of the evening — from a four-course dinner to the full tasting menu with rare pairings from the cellar wall beside you.",
  },
} as const;

export const giftsPage = {
  intro: {
    eyebrow: "Gift experiences",
    heading: "Give someone an evening.",
    body: "Each gift is presented in a letterpressed wallet and posted first class, or sent by email within the hour. All gifts are valid for twelve months and can be extended once by arrangement.",
  },
  experiences: [
    {
      name: "The Tasting, for two",
      price: "£290",
      description: "The full eight-course tasting menu for two guests, with a glass of champagne on arrival.",
    },
    {
      name: "The Tasting with wine, for two",
      price: "£480",
      description: "Eight courses with the classic wine pairing for two, and the sommelier at your table.",
    },
    {
      name: "Monetary gift card",
      price: "From £50",
      description: "For any amount from £50. Redeemable against food, wine and private dining.",
    },
  ],
  fulfilment:
    "Physical gifts are posted first class within two working days. Digital gifts are emailed within the hour, to you or directly to the recipient on a date you choose. Gifts are valid for twelve months.",
} as const;
