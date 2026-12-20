export type CourseBilling = "payment" | "subscription";

export type Course = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  details: readonly string[];
  image: string;
  alt: string;
  objectPosition?: string;
  billing: CourseBilling;
  /** Name of the env var that holds this course’s Stripe Price id (`price_...`). */
  priceEnv: string;
  duration?: string;
  featured?: boolean;
};

/**
 * Online study only. Titles follow lessons the studio already teaches.
 * A card can be purchased once its Stripe Price id is set in the matching env var
 * and the Price billing matches `billing` (one-time or recurring).
 */
export const courses: readonly Course[] = [
  {
    id: "academy",
    title: "The Academy",
    kicker: "Membership",
    summary:
      "Ongoing study with the house. New tutorials through the month, a live hour for questions, and the seasonal notes that keep a design room moving.",
    details: [
      "A live question hour each week",
      "Eight or nine tutorials a month",
      "Supplier notes for the season",
      "Staging for the door and the room",
      "Study at your own pace",
    ],
    image: "/images/social/ig-06-Df3cGF0TDNW.jpg",
    alt: "A flocked Christmas tree in chocolate, champagne, and warm light, installed in a living room",
    billing: "subscription",
    priceEnv: "STRIPE_PRICE_ACADEMY",
    duration: "Ongoing",
    featured: true,
  },
  {
    id: "holiday-drum",
    title: "The Holiday Drum",
    kicker: "Video lesson",
    summary: "How the plaid drum is built, from the form to the ribbon that finishes a Christmas swag.",
    details: ["Step-by-step studio video", "A supply list for the drum", "Yours to watch again"],
    image: "/images/social/ig-09-DfxpASkTtvX.jpg",
    alt: "A jeweled plaid drum held in the studio, with a dressed tree behind",
    objectPosition: "center top",
    billing: "payment",
    priceEnv: "STRIPE_PRICE_HOLIDAY_DRUM",
    duration: "About an hour",
  },
  {
    id: "pumpkin-wreath",
    title: "The Pumpkin Wreath",
    kicker: "Video lesson",
    summary: "An autumn wreath composed around pumpkins, built so the form still reads from the door.",
    details: ["Step-by-step studio video", "The order the pieces go on", "Yours to watch again"],
    image: "/images/social/fb-fall.jpg",
    alt: "Jeweled orange and navy pumpkins with a gold candlestick and a rose",
    billing: "payment",
    priceEnv: "STRIPE_PRICE_PUMPKIN_WREATH",
  },
  {
    id: "pumpkin-stems",
    title: "Glam Pumpkin Stems",
    kicker: "Video lesson",
    summary: "The stems that turn a plain pumpkin into a jewel for the table or the wreath.",
    details: ["Step-by-step studio video", "Materials for the stem", "Yours to watch again"],
    image: "/images/social/ig-11-Dfk1yZ4Ti30.jpg",
    alt: "Black velvet ribbon and crystal trim on a lit Christmas tree",
    billing: "payment",
    priceEnv: "STRIPE_PRICE_PUMPKIN_STEMS",
  },
  {
    id: "halloween-mirror",
    title: "The Glam Mirror",
    kicker: "Video lesson",
    summary: "A Halloween swag built around a mirror, finished with the house’s darker palette.",
    details: ["Step-by-step studio video", "How the mirror sits in the swag", "Yours to watch again"],
    image: "/images/social/ig-02-DgDmE67TDdZ.jpg",
    alt: "A pair of black, ivory, and gold double-door swags with magnolias and mirrored ornaments",
    billing: "payment",
    priceEnv: "STRIPE_PRICE_HALLOWEEN_MIRROR",
  },
  {
    id: "top-hat",
    title: "The Top Hat",
    kicker: "Video lesson",
    summary: "A handmade top hat for a character wreath, constructed in the design room rather than bought.",
    details: ["Step-by-step studio video", "The pattern of the hat", "Yours to watch again"],
    image: "/images/social/ig-03-Df8un9yzqxA.jpg",
    alt: "The Trendy Wreath House with a gold and ivory nutcracker swag",
    billing: "payment",
    priceEnv: "STRIPE_PRICE_TOP_HAT",
    duration: "46 minutes",
  },
  {
    id: "easter-ornament",
    title: "The Easter Ornament",
    kicker: "Video lesson",
    summary: "A jeweled ball for a spring arrangement, made to catch the light on a wreath or a table.",
    details: ["Step-by-step studio video", "How the ornament is dressed", "Yours to watch again"],
    image: "/images/social/ig-01-DgGGrz-zVzV.jpg",
    alt: "A long black, ivory, and gold Christmas garland held open to show its span",
    billing: "payment",
    priceEnv: "STRIPE_PRICE_EASTER_ORNAMENT",
  },
  {
    id: "velvet-macaron",
    title: "The Velvet Macaron",
    kicker: "Video lesson",
    summary: "A velvet macaron made as an embellishment — confection as ornament, not as something to eat.",
    details: ["Step-by-step studio video", "The layers of the macaron", "Yours to watch again"],
    image: "/images/social/ig-08-Dfz11syzyZT.jpg",
    alt: "A matching pair of red and green plaid swags with drums and gold violins",
    billing: "payment",
    priceEnv: "STRIPE_PRICE_VELVET_MACARON",
  },
  {
    id: "fantasy-mushroom",
    title: "The Fantasy Mushroom",
    kicker: "Video lesson",
    summary: "A storybook mushroom for a wreath, built glamorous rather than rustic.",
    details: ["Step-by-step studio video", "Shaping the cap and stem", "Yours to watch again"],
    image: "/images/social/ig-05-Df5IuKEzl1S.jpg",
    alt: "A red and gold Christmas tree with jeweled ribbon and glittered reindeer beside a staircase",
    billing: "payment",
    priceEnv: "STRIPE_PRICE_FANTASY_MUSHROOM",
  },
  {
    id: "valentine-table",
    title: "The Valentine Table",
    kicker: "Video lesson",
    summary: "A tablescape for the day, composed so the photograph and the room are the same thing.",
    details: ["Step-by-step studio video", "The order of the table", "Yours to watch again"],
    image: "/images/social/ig-04-tree.jpg",
    alt: "A traditional Christmas tree in red, emerald, and gold beneath a staircase",
    objectPosition: "center 40%",
    billing: "payment",
    priceEnv: "STRIPE_PRICE_VALENTINE_TABLE",
    duration: "33 minutes",
  },
];

export function courseById(id: string | undefined | null): Course | undefined {
  if (!id) return undefined;
  return courses.find((course) => course.id === id);
}

export function priceIdFor(course: Course): string | undefined {
  const value = process.env[course.priceEnv]?.trim();
  if (!value?.startsWith("price_")) return undefined;
  return value;
}

export function courseByPriceId(priceId: string | undefined | null): Course | undefined {
  if (!priceId) return undefined;
  return courses.find((course) => priceIdFor(course) === priceId);
}
