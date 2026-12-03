export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
}

export interface LandmarkItem {
  num: number;
  name: string;
  distanceText: string;
  angleDeg: number;
  ringRadius: number;
  isPlaceholder?: boolean;
}

export interface AmenityCardItem {
  title: string;
  description: string;
  icon:
    | "road"
    | "shieldCheck"
    | "trees"
    | "landmark"
    | "building"
    | "trophy"
    | "lamp"
    | "droplets";
}

export interface WhyInvestItem {
  numeral: string;
  title: string;
  detail: string;
}

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  isDrone: boolean;
  span?: "wide" | "tall" | "normal";
}

export interface TestimonialItem {
  quote: string;
  name: string;
  detail?: string;
}

export const PROJECT = {
  name: "Arihant Nagar",
  developer: "Arihant Associates",
  presentedBy: "ARIHANT ASSOCIATES PRESENTS",
  tagline: "A Heaven on Highway",
  subLocation:
    "Ring Road No. 1 (NH-53, Mumbai–Kolkata Highway), Sarona, Raipur, Chhattisgarh",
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
    charcoal: "#0E0E0E",
    charcoalElevated: "#161616",
    ivory: "#F5F1EA",
    gold: "#C8A96A",
    goldDarkText: "#8C6D32",
    plum: "#6B2D5C",
  },
  topStrip: {
    text: "Homes already built · 278 plots · Site visits open daily",
  },
  navLinks: [
    { label: "Overview", href: "#overview" },
    { label: "Location", href: "#location" },
    { label: "Master Plan", href: "#master-plan" },
    { label: "Amenities", href: "#amenities" },
    { label: "Gallery", href: "#gallery" },
    { label: "FAQ", href: "#faq" },
  ],
  stats: [
    { value: 20, suffix: " Acres", label: "Project Area" },
    { value: 278, suffix: "", label: "Total Plots" },
    { value: 1500, suffix: " sq ft", label: "Plot Area" },
    { value: 30, suffix: "×50 ft", label: "Plot Dimension" },
  ] as StatItem[],
  overview: {
    eyebrow: "OVERVIEW",
    headline:
      "A gated residential community on NH-53 where families are already living",
    paragraphs: [
      "Arihant Nagar is a 20-acre residential plotted colony crafted by Arihant Associates directly on Ring Road No. 1 (NH-53, Mumbai–Kolkata Highway) at Sarona, Raipur.",
      "Unlike speculative layouts waiting years for basic infrastructure, homes are already built and families are residing here today — surrounded by tree-lined avenues, a developed Central Park with amphitheatre, and a serene temple pavilion.",
    ],
    image: "/images/02-homes-already-built.jpg",
    badge: "Homes Already Built",
    highlights: [
      "Families already living on site",
      "Developed Central Park & Temple pavilion",
      "Direct Ring Road No. 1 (NH-53) frontage",
    ],
  },
  location: {
    eyebrow: "LOCATION ADVANTAGE",
    headline: "Connected to Everything That Matters",
    subcopy:
      "Positioned right on NH-53 in Sarona, placing healthcare, supermarkets, universities, and transit minutes from your gate.",
    highlight:
      "AIIMS Raipur & D-Mart ~1.0 km away · Shubham K Mart opposite the gate",
    note: "Indicative map, not to scale · Distances approximate",
    landmarks: [
      {
        num: 1,
        name: "Shubham K Mart",
        distanceText: "Opp. gate",
        angleDeg: -148,
        ringRadius: 56,
      },
      {
        num: 2,
        name: "D-Mart",
        distanceText: "1.0 km",
        angleDeg: -120,
        ringRadius: 72,
      },
      {
        num: 3,
        name: "AIIMS Raipur",
        distanceText: "1.0 km",
        angleDeg: -38,
        ringRadius: 72,
      },
      {
        num: 4,
        name: "Saraswati Nagar Rly. Stn.",
        distanceText: "1.5 km",
        angleDeg: -112,
        ringRadius: 102,
      },
      {
        num: 5,
        name: "NIT Raipur",
        distanceText: "2.5 km",
        angleDeg: -52,
        ringRadius: 132,
      },
      {
        num: 6,
        name: "Pt. Ravishankar Shukla Univ.",
        distanceText: "2.5 km",
        angleDeg: -22,
        ringRadius: 132,
      },
      {
        num: 7,
        name: "Kanger Valley Academy",
        distanceText: "2.5 km",
        angleDeg: 58,
        ringRadius: 132,
      },
      {
        num: 8,
        name: "Inter State Bus Terminal",
        distanceText: "4.1 km",
        angleDeg: 132,
        ringRadius: 185,
      },
      {
        num: 9,
        name: "Airport",
        distanceText: "__ min",
        angleDeg: 18,
        ringRadius: 185,
        isPlaceholder: true,
      },
    ] as LandmarkItem[],
    categories: [
      {
        id: "education",
        label: "Education",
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
        places: ["AIIMS Raipur", "Sankalp Hospital"],
      },
      {
        id: "shopping",
        label: "Shopping",
        places: ["Shubham K Mart (opposite the gate)", "D-Mart"],
      },
      {
        id: "transport",
        label: "Public Transport",
        places: [
          "Saraswati Nagar Rly. Station",
          "Railway Station Sarona (AIIMS Corridor)",
          "Inter State Bus Terminal",
        ],
      },
      {
        id: "entertainment",
        label: "Entertainment",
        places: ["Nandanvan", "Wonderland Park"],
      },
    ],
  },
  masterPlan: {
    eyebrow: "MASTER PLAN",
    headline: "Thoughtfully Planned 20-Acre Layout",
    subcopy:
      "278 residential plots of 1,500 sq ft (30 × 50 ft) arranged around wide tree-lined avenues, a lush central park, and dedicated sports and senior zones.",
    image: "/images/03-layout-plan.jpg",
    note: "Indicative layout, not to scale",
    ctaText: "Get Plot Availability on WhatsApp",
  },
  amenitiesSection: {
    eyebrow: "AMENITIES & INFRASTRUCTURE",
    headline: "Crafted for Balanced Family Living",
    subcopy:
      "Every corner of Arihant Nagar balances open green serenity, active sports spaces, and dependable colony infrastructure.",
    cards: [
      {
        title: "Wide Tree-Lined Roads",
        description:
          "Expansive main entry avenue from NH-53 with landscaped internal streets.",
        icon: "road",
      },
      {
        title: "Gated Colony Entry",
        description:
          "Defined highway entrance welcoming residents into a calm residential enclave.",
        icon: "shieldCheck",
      },
      {
        title: "Central Park & Garden",
        description:
          "The green heart with open gym, amphitheatre, garden trellis, and play area.",
        icon: "trees",
      },
      {
        title: "Temple & Senior Zone",
        description:
          "Serene temple pavilion, landscape garden, and senior citizen seating corner.",
        icon: "landmark",
      },
      {
        title: "Club Arihant",
        description:
          "Dedicated clubhouse featuring gym, yoga center, community hall & party lawn.",
        icon: "building",
      },
      {
        title: "Sport Arena",
        description:
          "Active outdoor spaces planned with Football and Badminton courts.",
        icon: "trophy",
      },
      {
        title: "Street Lights & Drainage",
        description:
          "Planned internal street illumination and systematic storm-water drainage.",
        icon: "lamp",
      },
      {
        title: "Water Supply & Security",
        description:
          "Planned water distribution network and community security provisions.",
        icon: "droplets",
      },
    ] as AmenityCardItem[],
  },
  gallery: [
    {
      src: "/images/10-highway-avenue-golden.jpg",
      alt: "Aerial view of Arihant Nagar wide tree-lined avenue connecting directly to NH-53",
      caption: "Wide tree-lined main avenue opening onto Ring Road No. 1 (NH-53)",
      isDrone: false,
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
      src: "/images/11-central-park-plots-golden.jpg",
      alt: "Aerial view of Central Park, children's play area, garden trellis and demarcated plots",
      caption: "Central Park, children's play area & demarcated residential plots",
      isDrone: false,
      span: "tall",
    },
    {
      src: "/images/12-temple-family-golden.jpg",
      alt: "Family visiting the serene temple pavilion inside Arihant Nagar",
      caption: "Temple pavilion for morning prayers & peaceful family evenings",
      isDrone: false,
      span: "normal",
    },
    {
      src: "/images/13-senior-garden-golden.jpg",
      alt: "Senior citizen couple walking along landscaped garden pathways at Arihant Nagar",
      caption: "Senior Citizen Zone & landscaped walking gardens",
      isDrone: false,
      span: "normal",
    },
    {
      src: "/images/01-hero-drone-colony-park.jpg",
      alt: "Aerial drone view of Arihant Nagar built homes and central park amphitheatre",
      caption: "Built residences overlooking the Central Park & amphitheatre",
      isDrone: true,
      span: "normal",
    },
    {
      src: "/images/04-central-park-aerial.jpg",
      alt: "Wide drone panorama of Central Park and residential colony",
      caption: "Central Park — the green heart of Arihant Nagar",
      isDrone: true,
      span: "normal",
    },
    {
      src: "/images/05-colony-aerial-top.jpg",
      alt: "Top-down drone view of colony house rows and park pathways",
      caption: "Tree-lined internal roads & green central park",
      isDrone: true,
      span: "normal",
    },
    {
      src: "/images/09-open-plots-site.jpg",
      alt: "Drone view of ready open residential plots with paved roads",
      caption: "Ready-to-build 1,500 sq ft (30 × 50 ft) plots",
      isDrone: true,
      span: "wide",
    },
  ] as GalleryPhoto[],
  whyInvest: {
    eyebrow: "WHY INVEST",
    headline: "Enduring Value on Raipur’s Ring Road",
    points: [
      {
        numeral: "01",
        title: "A Living, Developed Colony",
        detail:
          "Homes are already built and families live here today — inspect real roads, Central Park, and the temple before you book.",
      },
      {
        numeral: "02",
        title: "NH-53 Ring Road Frontage",
        detail:
          "Direct connectivity along Mumbai–Kolkata Highway in Sarona, placing you on one of Raipur’s primary residential growth corridors.",
      },
      {
        numeral: "03",
        title: "Freedom of a 30 × 50 ft Plot",
        detail:
          "Generous 1,500 sq ft dimensions let you design an independent residence tailored to multi-generational family comfort.",
      },
      {
        numeral: "04",
        title: "Everyday Essentials Within 1 km",
        detail:
          "Shubham K Mart opposite the gate, AIIMS Raipur and D-Mart within ~1 km, plus NIT, schools, and railway stations minutes away.",
      },
    ] as WhyInvestItem[],
  },
  // Populate only with verified buyer reviews; section stays hidden when empty
  testimonials: [] as TestimonialItem[],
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
      a: "Amenities include a lush Central Park (Open Gym, Children's Play Area, Garden Trellis, Amphitheatre), Temple & Senior Citizen Zone with Landscape Garden, Club Arihant (Gym, Yoga Center, Community Hall, Party Lawn), and a Sport Arena (Football Court, Badminton Court), alongside planned wide roads, lighting, drainage, water supply, and gated entry.",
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
