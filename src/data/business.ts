// Step Inn — verified Google Business Profile details.
// Every component reads business facts from here, so edits happen in one place.

export type DaySchedule = {
  /** minutes after midnight (Africa/Accra) */
  open: number;
  close: number;
};

/** Indexed by JS weekday: 0 = Sunday … 6 = Saturday */
const weeklySchedule: readonly DaySchedule[] = [
  { open: 12 * 60, close: 22 * 60 }, // Sunday
  { open: 7 * 60, close: 22 * 60 }, // Monday
  { open: 7 * 60, close: 22 * 60 },
  { open: 7 * 60, close: 22 * 60 },
  { open: 7 * 60, close: 22 * 60 },
  { open: 7 * 60, close: 22 * 60 },
  { open: 7 * 60, close: 22 * 60 }, // Saturday
];

export const business = {
  name: "Step Inn",
  legalName: "Step Inn Shopping Center",
  category: "Grocery & Retail Shopping Center",
  tagline: "Fresh produce, everyday groceries, electronics & home goods — under one roof.",
  description:
    "Step Inn Shopping Center is a family-oriented grocery and retail store in Dormaa Ahenkro, Ghana — known for great produce, wide variety, budget-friendly pricing and clearance deals.",
  timeZone: "Africa/Accra",

  address: {
    street: "Berekum - Dormaa Ahenkro Rd",
    landmark: "Opposite Presby Park",
    floor: "First floor of the main building",
    locality: "Dormaa Ahenkro",
    region: "Bono Region",
    country: "Ghana",
    countryCode: "GH",
  },
  branchNote: "Electronics shop near the New Lorry Terminal, Off Nkrankwanta Road",

  // Step Inn's Google Business Profile link (used for "Get Directions", footer and JSON-LD hasMap)
  mapsUrl:
    "https://www.google.com/search?kgmid=%2Fg%2F11fcqflpsv&hl=en-GH&q=Step%20Inn&shem=epsd1%2Cltae%2Crimspwouoe&shndl=30&source=sh%2Fx%2Floc%2Fosrp%2Fm1%2F4&kgs=ade64abe43e31fe1",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Step%20Inn%20Shopping%20Center%2C%20Dormaa%20Ahenkro%2C%20Ghana&z=16&output=embed",

  phones: [
    { display: "+233 24 192 4721", tel: "+233241924721" },
    { display: "+233 50 694 0601", tel: "+233506940601" },
    { display: "+233 24 325 3760", tel: "+233243253760" },
  ],
  /** WhatsApp number used for orders (international format, no +) */
  whatsapp: "233241924721",
  primaryPhone: { display: "+233 24 192 4721", tel: "+233241924721" },
  email: "stepinnshoppingcenter@gmail.com",
  facebook: "https://www.facebook.com/StepInnShoppingCenter/",

  hours: [
    { days: "Monday – Saturday", time: "7:00 AM – 10:00 PM" },
    { days: "Sunday", time: "12:00 PM – 10:00 PM" },
  ],
  /** Indexed by JS weekday: 0 = Sunday … 6 = Saturday */
  weeklySchedule,

  services: ["In-store shopping", "In-store pickup", "Local delivery", "No-contact delivery"],
  payments: ["Cash", "MTN MoMo", "Telecel Cash", "ATMoney", "NFC mobile payments"],

  rating: { value: 4.1, count: 91 },
  knownFor: ["Great produce", "Wide variety", "Budget-friendly pricing", "Clearance deals"],
  highlights: ["Fresh Produce", "Everyday Groceries", "Electronics & Home Goods"],
} as const;

export const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const fullAddress = `${business.address.street}, ${business.address.landmark}, ${business.address.locality}, ${business.address.country}`;
