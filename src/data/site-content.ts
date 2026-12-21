export const site = {
  name: 'The Trendy Wreath House',
  tagline:
    'Seasonal Décor · Custom Designs · Residential & Commercial Installations',
  description:
    'Full-service seasonal décor, custom designs, and luxury residential and commercial installations crafted throughout the year.',
  serviceArea: 'Greater Houston, Texas',
  /** Provisional canonical URL. Replace when the live domain is confirmed. */
  url: 'https://thetrendywreathhouse.com',
  year: 2026,
} as const;

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses' },
] as const;

export const heroSlides = [
  {
    src: '/images/drive/IMG_0965.png',
    alt: 'Bay-window salon transformed with a bespoke champagne tree, fireplace mantel garland, and chandelier warmth',
    label: 'Residential Installation · Full Salon & Mantel',
    objectPosition: '50% 42%',
    mobileObjectPosition: '44% 38%',
  },
  {
    src: '/images/drive/IMG_0975.png',
    alt: 'Luxury hospitality suite styled with an obsidian velvet and antique gold headboard garland and wreath',
    label: 'Hospitality & Suite Styling · Noir & Gold',
    objectPosition: '48% 36%',
    mobileObjectPosition: '34% 38%',
  },
  {
    src: '/images/portfolio/img-2015-1.webp',
    alt: 'Commercial storefront installation with full archway evergreen garland, custom planters, and door swag',
    label: 'Commercial Installation · Storefront & Entry',
    objectPosition: '50% 60%',
    mobileObjectPosition: '50% 58%',
  },
  {
    src: '/images/portfolio/img-1680.webp',
    alt: 'Sweeping wrought-iron staircase draped end-to-end in magnolia, pinecone, and brocade ribbon garland',
    label: 'Residential Architecture · Grand Staircase',
    objectPosition: '50% 52%',
    mobileObjectPosition: '48% 50%',
  },
] as const;

export const hero = {
  eyebrow: 'Greater Houston · Residential & Commercial',
  title: ['Elevated seasonal décor', 'designed for every space.'],
  body: 'From full-home holiday transformations and sweeping staircases to commercial storefronts, lobbies, and year-round bespoke designs — we dress the spaces people remember.',
  primary: { label: 'Explore Our Work', href: '/portfolio' },
  secondary: { label: 'Book a Consultation', href: '/contact' },
} as const;

export type ServicePillar = {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  summary: string;
  highlights: readonly string[];
  image: string;
  alt: string;
  objectPosition?: string;
  inquiryParam: string;
};

export const servicePillars: readonly ServicePillar[] = [
  {
    id: 'residential',
    number: '01',
    title: 'Residential Installations',
    eyebrow: 'Private Homes & Estates',
    summary:
      'Full-scale interior and exterior transformations tailored to your home’s architecture, furniture, and natural light — from grand foyers and staircases to formal salons, mantels, and holiday trees.',
    highlights: [
      'Custom-styled Christmas trees and multi-room holiday transformations',
      'Fireplace mantels, curved staircases, banisters, and architectural garlands',
      'Exterior double-door swags, entryway urns, and front-porch compositions',
      'Dining rooms, bedrooms, and entertaining spaces styled cohesively',
    ],
    image: '/images/portfolio/img-1687.webp',
    alt: 'Full residential living room installation with dressed stone hearth, china cabinet garlands, and coffee table centerpiece',
    objectPosition: 'center 55%',
    inquiryParam: 'residential',
  },
  {
    id: 'commercial',
    number: '02',
    title: 'Commercial & Hospitality',
    eyebrow: 'Storefronts, Lobbies & Venues',
    summary:
      'High-impact seasonal installations engineered to stop foot traffic, reflect your brand identity, and welcome every guest — delivered on schedule with zero disruption to daily operations.',
    highlights: [
      'Retail storefronts, boutique entries, and full façade framing garlands',
      'Hotel lobbies, boutique suites, restaurants, and private lounges',
      'Medical practices, executive offices, and community clubhouses',
      'Durable, commercial-grade mechanics with seamless takedown options',
    ],
    image: '/images/portfolio/img-2015-1.webp',
    alt: 'Commercial brick storefront framed with red, emerald, and gold garland, oversized ornaments, planters, and entrance swag',
    objectPosition: 'center 56%',
    inquiryParam: 'commercial',
  },
  {
    id: 'seasonal',
    number: '03',
    title: 'Year-Round Seasonal Décor',
    eyebrow: 'Spring · Summer · Autumn · Winter',
    summary:
      'Our work doesn’t begin and end in December. We refresh homes and businesses through every turn of the calendar so your space feels effortlessly curated in every season.',
    highlights: [
      'Spring botanical refreshes, Easter tablescapes, and floral entries',
      'Summer porch styling, patio florals, and bright entertaining accents',
      'Autumn harvest mantels, jeweled pumpkin centerpieces, and Halloween glam',
      'Priority seasonal retainer scheduling for returning residential & commercial clients',
    ],
    image: '/images/social/fb-fall.jpg',
    alt: 'Autumn centerpiece with jeweled velvet pumpkins, gold candlestick, and warm roses',
    objectPosition: 'center center',
    inquiryParam: 'seasonal',
  },
  {
    id: 'custom',
    number: '04',
    title: 'Bespoke Custom Designs',
    eyebrow: 'Commissioned Studio Pieces',
    summary:
      'One-of-a-kind pieces handcrafted in our studio to match your exact palette, finishes, and scale — built with couture ribbon, layered florals, and heirloom-quality materials.',
    highlights: [
      'Statement wreaths, paired double-door swags, and custom-length garlands',
      'Bespoke dining tablescapes, floral centerpieces, and mantel runners',
      'Custom palettes matched directly to your fabrics, wallpaper, and metals',
      'Hand-layered textures designed to read beautifully both up close and at scale',
    ],
    image: '/images/portfolio/img-1707.webp',
    alt: 'Custom matching double-door swags with snowy owls, pinecones, and gold ribbon on dark wood estate doors',
    objectPosition: 'center 45%',
    inquiryParam: 'custom',
  },
];

export const processSteps = [
  {
    number: '01',
    title: 'Consultation & Walkthrough',
    body: 'We meet on-site or review photographs and measurements of your residence or business to understand your architecture, palette, and goals for the season.',
  },
  {
    number: '02',
    title: 'Custom Design Concept',
    body: 'We curate a tailored visual direction — selecting ribbons, botanicals, ornaments, lighting, and custom pieces proportioned specifically to your spaces.',
  },
  {
    number: '03',
    title: 'White-Glove Installation',
    body: 'Our team handles every detail on-site — shaping, wiring, lighting, and layering each room or storefront until the entire space feels effortless and complete.',
  },
  {
    number: '04',
    title: 'Seasonal Refresh & Takedown',
    body: 'When the season turns, we offer careful takedown and seamless transition into your next seasonal look so your home or business stays welcoming year-round.',
  },
] as const;

export const aboutContent = {
  eyebrow: 'About the house',
  headline: ['Designed for the room.', 'Crafted to welcome.'],
  lead: 'The Trendy Wreath House began with a passion for statement-making craftsmanship and grew into a full-service seasonal design and installation studio serving residences and commercial spaces across The Woodlands and Greater Houston.',
  paragraphs: [
    'While our name honors where our studio began, our work extends far beyond the front door. Clients call on us to transform entire homes, grand staircases, fireplace hearths, boutique suites, medical offices, and commercial storefronts — bringing the same architectural eye and couture detailing to every square foot.',
    'Every installation starts with the space itself. Rather than forcing a pre-packaged theme onto a room, we study the undertones of your woodwork, stone, textiles, lighting, and brand identity. From blush velvet parlors and moody noir suites to classic crimson tartan and vibrant autumn tablescapes, every ribbon fold and botanical stem is placed by hand.',
    'Whether you are welcoming family home for the holidays, refreshing your interiors for spring and autumn, or creating an unforgettable storefront impression for your clients, our goal is simple: to make your space feel elevated, deeply welcoming, and unmistakably yours.',
  ],
  portrait: '/images/social/ig-03-Df8un9yzqxA.jpg',
  portraitAlt:
    'Founder of The Trendy Wreath House holding a custom gold and ivory nutcracker swag',
  values: [
    {
      title: 'Architecture-First Design',
      body: 'Every tree, garland, and arrangement is proportioned to the ceiling height, millwork, and lighting of the room it inhabits.',
    },
    {
      title: 'Four-Season Craftsmanship',
      body: 'From crisp spring florals and rich autumn harvests to grand holiday installations, we style spaces across the entire calendar.',
    },
    {
      title: 'White-Glove Execution',
      body: 'Thoughtful sourcing, meticulous on-site installation, and respectful care for fine homes and active commercial environments.',
    },
  ],
} as const;

export const contact = {
  email: 'info@thetrendywreathhouse.com',
  phones: ['(346) 732-4215', '(346) 549-7804'],
  instagram: 'https://www.instagram.com/thetrendywreathhouse',
  instagramHandle: '@thetrendywreathhouse',
  facebook: 'https://www.facebook.com/trendywreathhouse',
  location: 'Greater Houston, TX',
} as const;

export const policies = [{ label: 'Privacy' }, { label: 'Terms' }] as const;

/** Stripe Product sold on `/courses`. Price, title, and description stay live in Stripe. */
export const courseProductId = 'prod_UQRtaduJrbJAlf';
