export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  displayValue: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: "sparkles" | "trees" | "home" | "trophy" | "users" | "mapPin";
}

export interface LayoutHotspot {
  id: string;
  label: string;
  xPercent: number;
  yPercent: number;
  description: string;
  image: string;
  accent: string;
}

export interface AmenityPanel {
  id: string;
  eyebrow: string;
  lightTitle: string;
  boldTitle: string;
  description: string;
  accent: string;
  bgDark?: boolean;
  primaryImage?: string;
  secondaryImage?: string;
  isDrone?: boolean;
  items: { label: string; icon: string }[];
}

export interface LandmarkItem {
  num: number;
  name: string;
  distanceText: string;
  distanceKm: number | null;
  angleDeg: number;
  ringRadius: number;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  isDrone: boolean;
  span?: "wide" | "tall" | "normal";
}

export const BRAND_STRIPE = [
  "#6B2A5E", // Plum
  "#2E6B30", // Forest Green
  "#2F55A4", // Royal Blue
  "#B4491E", // Burnt Orange
  "#4A52B0", // Indigo
  "#B3302A", // Crimson
] as const;

export const PROJECT = {
  name: "Arihant Nagar",
  developer: "Arihant Associates",
  presentedBy: "Arihant Associates Presents",
  tagline: "A Heaven on Highway",
  subLocation: "Ring Road No. 1 (NH-53, Mumbai–Kolkata Highway), Sarona, Raipur, Chhattisgarh",
  shortLocation: "Ring Road No. 1 (NH-53), Sarona, Raipur",
  type: "Residential plotted colony · Sports & leisure community",
  hindiLines: {
    hero: "Sapno ka ghar, highway ke paas",
    whyBuy: "Apna ghar, apni zameen, apne tareeke se.",
  },
  phoneDisplay: "+91 91834 77533",
  phoneRaw: "919183477533",
  telHref: "tel:+919183477533",
  whatsappBase: "https://wa.me/919183477533",
  priceNote: "Price on Request",
  reraNumber: "{{RERA_NUMBER}}",
  siteLatLng: "{{SITE_LAT_LNG}}",
  googleMapEmbedQuery: "Sarona, Raipur, Chhattisgarh",
  colors: {
    plum: "#6B2A5E",
    green: "#2E6B30",
    blue: "#2F55A4",
    orange: "#B4491E",
    indigo: "#4A52B0",
    crimson: "#B3302A",
    charcoal: "#1E1E24",
    cream: "#FAF7F2",
  },
  topStrip: {
    text: "Homes already built · 278 plots · Site visits open daily",
  },
  stats: [
    { value: 20, suffix: " Acres", label: "Project Area", displayValue: "20 Acres" },
    { value: 278, suffix: "", label: "Total Plots", displayValue: "278 Plots" },
    { value: 1500, suffix: " sq ft", label: "Plot Area", displayValue: "1,500 sq ft" },
    { value: 30, suffix: "×50 ft", label: "Plot Dimension", displayValue: "30×50 ft" },
  ] as StatItem[],
  proof: {
    headingLight: "Not a promise,",
    headingBold: "a living colony.",
    badge: "HOMES ALREADY BUILT",
    image: "/images/02-homes-already-built.jpg",
    copy: "Unlike empty layouts waiting years for basic roads, families are already living in Arihant Nagar. Walk the tree-lined streets, see the central park in full bloom, and choose your plot with complete peace of mind.",
    chips: [
      "Families already living here",
      "Developed park & temple",
      "On NH-53 Ring Road",
    ],
  },
  pillarsSection: {
    eyebrow: "THE PROJECT",
    headingLight: "Experience the",
    headingBold: "Balanced Life",
    intro:
      "Arihant Nagar is a 20-acre residential plotted colony on Ring Road No. 1 (NH-53, Mumbai–Kolkata Highway) at Sarona, Raipur — a living sports & leisure community thoughtfully planned for multi-generational family life.",
    pillars: [
      {
        id: "aesthetics",
        title: "Aesthetics",
        description: "Planned layout, tree-lined roads",
        color: "#6B2A5E",
        icon: "sparkles",
      },
      {
        id: "nature",
        title: "Nature",
        description: "Central park & landscape gardens",
        color: "#2E6B30",
        icon: "trees",
      },
      {
        id: "comfort",
        title: "Comfort & Completeness",
        description: "Club, temple and daily needs",
        color: "#2F55A4",
        icon: "home",
      },
      {
        id: "sports",
        title: "Sports & Leisure",
        description: "Football & badminton courts",
        color: "#B4491E",
        icon: "trophy",
      },
      {
        id: "community",
        title: "Community",
        description: "Senior citizen zone & play areas",
        color: "#4A52B0",
        icon: "users",
      },
      {
        id: "location",
        title: "Location",
        description: "A heaven on the highway, NH-53",
        color: "#B3302A",
        icon: "mapPin",
      },
    ] as PillarItem[],
  },
  layoutPlan: {
    eyebrow: "LAYOUT PLAN",
    headingLight: "A well planned",
    headingBold: "Layout",
    image: "/images/03-layout-plan.jpg",
    note: "Indicative layout, not to scale",
    ctaText: "Want to choose your plot? Get the plot availability on WhatsApp →",
    hotspots: [
      {
        id: "main-entry",
        label: "Main Entry",
        xPercent: 13.5,
        yPercent: 45.2,
        description: "Wide tree-lined main entry road connecting directly from Ring Road No. 1 (NH-53).",
        image: "/images/01-hero-drone-colony-park.jpg",
        accent: "#6B2A5E",
      },
      {
        id: "central-park",
        label: "Central Park",
        xPercent: 57.5,
        yPercent: 49.5,
        description: "The green heart of the colony with amphitheatre, open gym, garden trellis & play area.",
        image: "/images/04-central-park-aerial.jpg",
        accent: "#2E6B30",
      },
      {
        id: "temple-senior",
        label: "Senior Citizen Zone & Temple",
        xPercent: 39.2,
        yPercent: 10.5,
        description: "A serene corner for morning prayers, walks, landscaped seating and quiet evenings.",
        image: "/images/06-temple.jpg",
        accent: "#B4491E",
      },
      {
        id: "kids-play",
        label: "Children's Play Area",
        xPercent: 28.5,
        yPercent: 78.0,
        description: "Dedicated green play pocket tucked safely inside the internal road network.",
        image: "/images/07-landscape-garden.jpg",
        accent: "#2F55A4",
      },
      {
        id: "sport-arena",
        label: "Sport Arena",
        xPercent: 79.2,
        yPercent: 88.8,
        description: "Active recreation zone planned with dedicated Football and Badminton courts.",
        image: "/images/05-colony-aerial-top.jpg",
        accent: "#2E6B30",
      },
      {
        id: "existing-houses",
        label: "Existing Houses",
        xPercent: 64.5,
        yPercent: 8.5,
        description: "Built homes where families are already residing — proof of a thriving community.",
        image: "/images/02-homes-already-built.jpg",
        accent: "#6B2A5E",
      },
      {
        id: "future-expansion",
        label: "Future Expansion",
        xPercent: 23.8,
        yPercent: 61.0,
        description: "Reserved frontage land earmarked for future phase expansion along the highway.",
        image: "/images/09-open-plots-site.jpg",
        accent: "#B3302A",
      },
    ] as LayoutHotspot[],
  },
  amenities: [
    {
      id: "central-park",
      eyebrow: "CENTRAL PARK",
      lightTitle: "Here Life is a",
      boldTitle: "Celebration!",
      description:
        "The green heart of the colony, a vibrant outdoor space to celebrate everyday life with friends and family.",
      accent: "#2F55A4",
      primaryImage: "/images/04-central-park-aerial.jpg",
      secondaryImage: "/images/05-colony-aerial-top.jpg",
      isDrone: true,
      items: [
        { label: "Open Gym", icon: "dumbbell" },
        { label: "Children's Play Area", icon: "sparkles" },
        { label: "Garden Trellis", icon: "flower" },
        { label: "Amphitheatre", icon: "theater" },
      ],
    },
    {
      id: "temple",
      eyebrow: "TEMPLE & SENIOR ZONE",
      lightTitle: "Life is better",
      boldTitle: "with Peace",
      description:
        "A calm corner for morning prayers, unhurried walks and cherished time with grandchildren.",
      accent: "#B4491E",
      primaryImage: "/images/06-temple.jpg",
      secondaryImage: "/images/07-landscape-garden.jpg",
      isDrone: false,
      items: [
        { label: "Senior Citizen Zone", icon: "heart" },
        { label: "Temple", icon: "landmark" },
        { label: "Landscape Garden", icon: "trees" },
        { label: "Children's Play Area", icon: "smile" },
      ],
    },
    {
      id: "club-arihant",
      eyebrow: "CLUB HOUSE · CLUB ARIHANT",
      lightTitle: "Life is better in",
      boldTitle: "Community!",
      description:
        "A dedicated clubhouse planned for daily fitness, family celebrations and neighbours coming together.",
      accent: "#4A52B0",
      bgDark: true,
      items: [
        { label: "Gym", icon: "dumbbell" },
        { label: "Yoga Center", icon: "sun" },
        { label: "Community Hall", icon: "building" },
        { label: "Party Lawn", icon: "party" },
      ],
    },
    {
      id: "sport-arena",
      eyebrow: "SPORT ARENA",
      lightTitle: "Here Life is",
      boldTitle: "Healthier",
      description:
        "Communities that play together stay healthier, active and happier across every generation.",
      accent: "#2E6B30",
      bgDark: true,
      items: [
        { label: "Football Court", icon: "trophy" },
        { label: "Badminton Court", icon: "zap" },
      ],
    },
  ] as AmenityPanel[],
  gallery: [
    {
      src: "/images/01-hero-drone-colony-park.jpg",
      alt: "Aerial drone view of Arihant Nagar built homes and central park amphitheatre",
      caption: "Built homes surrounding the lush Central Park & amphitheatre",
      isDrone: true,
      span: "wide",
    },
    {
      src: "/images/02-homes-already-built.jpg",
      alt: "Row of finished homes already inhabited in Arihant Nagar",
      caption: "Families already residing in finished homes",
      isDrone: true,
      span: "normal",
    },
    {
      src: "/images/05-colony-aerial-top.jpg",
      alt: "Top-down drone view of colony house rows and park pathways",
      caption: "Planned internal roads, tree cover & green park",
      isDrone: true,
      span: "tall",
    },
    {
      src: "/images/04-central-park-aerial.jpg",
      alt: "Wide drone panorama of Central Park and residential colony",
      caption: "Central Park — the green heart of Arihant Nagar",
      isDrone: true,
      span: "normal",
    },
    {
      src: "/images/06-temple.jpg",
      alt: "Temple pavilion with tiled courtyard and seating",
      caption: "Peaceful temple pavilion inside the colony",
      isDrone: false,
      span: "normal",
    },
    {
      src: "/images/07-landscape-garden.jpg",
      alt: "Landscape garden and senior citizen walking zone",
      caption: "Senior Citizen Zone & landscaped lawn",
      isDrone: false,
      span: "normal",
    },
    {
      src: "/images/09-open-plots-site.jpg",
      alt: "Drone view of ready open residential plots with paved roads",
      caption: "Ready-to-build 1,500 sq ft plots with internal roads",
      isDrone: true,
      span: "wide",
    },
  ] as GalleryPhoto[],
  location: {
    eyebrow: "LOCATION MAP",
    headingLight: "Here Convenience is",
    headingBold: "No Coincidence!",
    highlight: "AIIMS Raipur & D-Mart just 1 km away · Shubham K Mart right opposite the gate",
    note: "Indicative map, not to scale",
    landmarks: [
      { num: 1, name: "Shubham K Mart", distanceText: "Opp. gate", distanceKm: null, angleDeg: -148, ringRadius: 56 },
      { num: 2, name: "D-Mart", distanceText: "1.0 km", distanceKm: 1.0, angleDeg: -120, ringRadius: 72 },
      { num: 3, name: "AIIMS Raipur", distanceText: "1.0 km", distanceKm: 1.0, angleDeg: -38, ringRadius: 72 },
      { num: 4, name: "Saraswati Nagar Rly. Stn.", distanceText: "1.5 km", distanceKm: 1.5, angleDeg: -112, ringRadius: 102 },
      { num: 5, name: "NIT Raipur", distanceText: "2.5 km", distanceKm: 2.5, angleDeg: -52, ringRadius: 132 },
      { num: 6, name: "Pt. Ravishankar Shukla Univ.", distanceText: "2.5 km", distanceKm: 2.5, angleDeg: -22, ringRadius: 132 },
      { num: 7, name: "Kanger Valley Academy", distanceText: "2.5 km", distanceKm: 2.5, angleDeg: 58, ringRadius: 132 },
      { num: 8, name: "Inter State Bus Terminal", distanceText: "4.1 km", distanceKm: 4.1, angleDeg: 132, ringRadius: 185 },
    ] as LandmarkItem[],
    categories: [
      {
        id: "education",
        label: "Education",
        color: "#2F55A4",
        places: [
          "Pt. Ravishankar Shukla Univ.",
          "NIT Raipur (National Institute of Technology)",
          "RITEE College",
          "Royal College of Pharmacy",
          "Kanger Valley Academy",
          "KPS Sarona",
          "Radiant Way Public School",
        ],
      },
      {
        id: "healthcare",
        label: "Healthcare",
        color: "#2E6B30",
        places: ["AIIMS Raipur", "Sankalp Hospital"],
      },
      {
        id: "shopping",
        label: "Shopping",
        color: "#6B2A5E",
        places: ["Shubham K Mart (opposite the gate)", "D-Mart"],
      },
      {
        id: "transport",
        label: "Public Transport",
        color: "#B3302A",
        places: [
          "Saraswati Nagar Rly. Station",
          "Railway Station Sarona (AIIMS Corridor)",
          "Inter State Bus Terminal",
        ],
      },
      {
        id: "entertainment",
        label: "Entertainment",
        color: "#B4491E",
        places: ["Nandanvan", "Wonderland Park"],
      },
    ],
  },
  whyBuy: {
    headingLight: "Why Families Choose",
    headingBold: "Arihant Nagar",
    reasons: [
      {
        title: "Build Your Own Home, Your Way",
        detail: "Generous 1,500 sq ft (30 × 50 ft) residential plots give you full freedom to design a spacious duplex or bungalow suited to your family.",
        accent: "#6B2A5E",
      },
      {
        title: "Prime NH-53 Growth Corridor",
        detail: "Direct frontage on Ring Road No. 1 (NH-53, Mumbai–Kolkata Highway) in Sarona — one of Raipur's fastest-developing residential corridors.",
        accent: "#B3302A",
      },
      {
        title: "Safe, Multi-Generational Community",
        detail: "Thoughtful spaces for every age: dedicated Senior Citizen Zone & Temple for parents, play areas and Sport Arena for children.",
        accent: "#2E6B30",
      },
      {
        title: "Daily Needs Within 1 km",
        detail: "Shubham K Mart is right opposite the gate, AIIMS Raipur and D-Mart are ~1 km away, and top schools, NIT & railway stations are minutes away.",
        accent: "#2F55A4",
      },
      {
        title: "See It Before You Buy",
        detail: "No waiting on empty promises — paved roads, lush Central Park, temple, and occupied homes are already standing on site today.",
        accent: "#B4491E",
      },
    ],
  },
  faqs: [
    {
      q: "Where exactly is Arihant Nagar located?",
      a: "Arihant Nagar is located directly on Ring Road No. 1 (NH-53, Mumbai–Kolkata Highway) at Sarona, Raipur, Chhattisgarh — right opposite Shubham K Mart and approximately 1.0 km from AIIMS Raipur and D-Mart.",
    },
    {
      q: "What is the plot size and total project area?",
      a: "The project spans 20 acres with 278 residential plots. The standard plot size is 1,500 sq ft (30 × 50 ft).",
    },
    {
      q: "Are homes already built in the colony?",
      a: "Yes. Arihant Nagar is a living, developed colony where multiple homes are already built and families are residing. The Central Park, temple pavilion, and internal roads are already on ground.",
    },
    {
      q: "What amenities are available at Arihant Nagar?",
      a: "Amenities include a lush Central Park (Open Gym, Children's Play Area, Garden Trellis, Amphitheatre), Temple & Senior Citizen Zone with Landscape Garden, Club Arihant (Gym, Yoga Center, Community Hall, Party Lawn), and a Sport Arena (Football Court, Badminton Court).",
    },
    {
      q: "How do I book a site visit?",
      a: "Fill in the quick visit form on this page, call us directly on +91 91834 77533, or tap 'Get Price on WhatsApp' to schedule a free guided site visit any day of the week.",
    },
    {
      q: "What is the price of a plot at Arihant Nagar?",
      a: "Prices vary by plot location. WhatsApp us on +91 91834 77533 or submit your enquiry for current price & availability.",
    },
  ],
  disclaimer:
    "Photographs are actual drone images of the site. Layout and map are indicative; distances are approximate. Specifications and availability are subject to change; please confirm details at the time of booking.",
} as const;

export function buildWhatsAppUrl(customText?: string): string {
  const defaultMsg =
    "Hi, I'm interested in a residential plot at Arihant Nagar, Sarona, Raipur. Please share price & availability.";
  const msg = encodeURIComponent(customText || defaultMsg);
  return `${PROJECT.whatsappBase}?text=${msg}`;
}

export function buildDirectionsUrl(): string {
  const hasRealCoords = !PROJECT.siteLatLng.includes("{{");
  const dest = hasRealCoords ? PROJECT.siteLatLng : PROJECT.googleMapEmbedQuery;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
}

export function buildGoogleMapEmbedUrl(): string {
  const hasRealCoords = !PROJECT.siteLatLng.includes("{{");
  const q = hasRealCoords ? PROJECT.siteLatLng : PROJECT.googleMapEmbedQuery;
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}
