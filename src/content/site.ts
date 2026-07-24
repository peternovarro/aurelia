/**
 * Central site configuration. Location, hours and contact details are
 * deliberately configurable so the site can be adapted to a real
 * restaurant without touching presentation components.
 */

export const site = {
  name: "AURELIA",
  tagline: "An evening, considered.",
  supporting:
    "Seasonal ingredients. Precise technique. A dining room shaped around the moment.",
  description:
    "AURELIA is a contemporary fine-dining restaurant combining seasonal British ingredients, European technique and restrained theatrical presentation.",
  url: "https://aurelia.example.com",
  email: "reservations@aurelia.example.com",
  phone: "+44 (0)20 0000 0000",
  address: {
    line1: "14 Founders Row",
    line2: "City Centre",
    city: "London",
    postcode: "EC1A 0AA",
    country: "GB",
  },
  geo: { latitude: 51.5194, longitude: -0.0987 },
  hours: [
    { days: "Tuesday – Thursday", open: "18:00", close: "23:00" },
    { days: "Friday – Saturday", open: "17:30", close: "23:30" },
    { days: "Sunday – Monday", open: "Closed", close: "" },
  ],
  priceRange: "£££",
  cancellationPolicy:
    "Tables are held for 15 minutes. Cancellations within 48 hours of your booking, or non-arrival, may incur a charge of £50 per guest.",
  dressGuidance:
    "Smart casual. Jackets are welcome but not required. We simply ask that guests avoid sportswear.",
  transport: [
    {
      mode: "Underground",
      detail: "Five minutes on foot from Farringdon station (Elizabeth, Circle, Hammersmith & City and Metropolitan lines).",
    },
    {
      mode: "Rail",
      detail: "Farringdon and City Thameslink are both within a short walk.",
    },
    {
      mode: "Parking",
      detail: "Limited street parking after 18:30. The nearest car park is on Smithfield Street, three minutes away.",
    },
  ],
  accessibility:
    "The dining room and accessible washroom are at street level, with step-free access from Founders Row. Please tell us about any access requirements when booking and we will make sure everything is ready before you arrive.",
} as const;

export type Site = typeof site;
