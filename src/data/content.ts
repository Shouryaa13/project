const CDN = "https://comptechcompressor.com/wp-content/uploads";

export const images = {
  logo: `${CDN}/2020/05/comptech_logo-1.png`,
  logoWhite: `${CDN}/2020/07/comptech_logo_white-1024x248.png`,
  heroSlides: [
    `${CDN}/2023/05/Skype_Picture_2023_05_05T08_12_46_447Z.jpeg`,
    `${CDN}/2020/06/comptech-efficiency-new.jpg`,
    `${CDN}/2020/01/comptech-slider-1-scaled.jpg`,
    `${CDN}/2020/06/dealer-first-slider.jpg`,
    `${CDN}/2020/06/SERVICES.jpg`,
  ],
  featureCards: [
    `${CDN}/2023/05/Skype_Picture_2023_05_05T08_12_46_447Z.jpeg`,
    `${CDN}/2020/06/comptech-efficiency-new.jpg`,
    `${CDN}/2020/01/comptech-slider-1-scaled.jpg`,
    `${CDN}/2020/06/dealer-first-slider.jpg`,
    `${CDN}/2020/06/SERVICES.jpg`,
  ],
  aboutBanner: `${CDN}/2026/03/Compressor-Group-Image-home.png`,
  customers: Array.from({ length: 18 }, (_, i) => {
    const n = i < 4 ? i + 1 : i < 13 ? i + 3 : i + 6;
    return `${CDN}/2020/02/c${n}-300x300.png`;
  }),
  news: [
    `${CDN}/2020/05/Home-Page-Event-1.jpg`,
    `${CDN}/2023/11/GFM-Invitation-4.jpg`,
    `${CDN}/2020/05/Home-Page-Event-3.jpg`,
  ],
};

export type ProductCategory =
  | "screw"
  | "oil-free"
  | "pet"
  | "piston"
  | "accessories"
  | "all";

export type Product = {
  id: string;
  title: string;
  slug: string;
  category: ProductCategory;
  image: string;
  description?: string;
  specs: { label: string; value: string }[];
  industries?: string[];
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: "2-stage-screw",
    title: "2 Stage Screw Air Compressor with Super Premium Efficiency",
    slug: "2-stage-screw-air-compressor",
    category: "screw",
    image: `${CDN}/2026/03/Compressor-Group-Image-home.png`,
    description:
      "India's first domestically manufactured 2-stage premium efficiency screw compressor.",
    specs: [],
    featured: true,
  },
  {
    id: "hp-oil-free-pet",
    title: "High Pressure Oil-Free Compressor for PET Industry",
    slug: "high-pressure-oil-free-air-compressor",
    category: "pet",
    image: `${CDN}/2026/03/High-Pressure-Oil-Free-Compressor-for-PET-Industry-home-2026.png`,
    description:
      "Oil-free air with Balanced Opposed technology and 3-stage compression.",
    specs: [
      { label: "Power", value: "30–950 HP / 22–710 kW" },
      { label: "Pressure", value: "25–42 bar" },
      { label: "Flow", value: "85–2565 cfm / 2.4–72.63 m³/min" },
    ],
    industries: ["PET Blowing", "Pharmaceuticals", "High pressure testing"],
  },
  {
    id: "screw-ie4-vfd",
    title: "Screw Air Compressor with Premium Efficiency IE4 PM Motor & VFD",
    slug: "screw-air-compressor",
    category: "screw",
    image: `${CDN}/2020/08/VNVNV.png`,
    description: "Premium efficiency screw compressor with IE4 permanent magnet motor.",
    specs: [
      { label: "Power", value: "7.5–355 HP / 5.5–250 kW" },
      { label: "Pressure", value: "3–13 bar" },
      { label: "Flow", value: "25–1800 cfm / 0.7–50.97 m³/min" },
    ],
    industries: ["Textiles", "Chemicals", "Engineering", "Plastics", "PET Blowing"],
  },
  {
    id: "air-booster-pet",
    title: "High Pressure Air Booster for PET Industry",
    slug: "air-booster-for-pet",
    category: "pet",
    image: `${CDN}/2026/03/High-Pressure-Air-Booster-for-PET-Industry-home-2026.png`,
    description: "High pressure air booster optimized for PET blowing applications.",
    specs: [
      { label: "Power", value: "10–50 HP / 7.5–37 kW" },
      { label: "Pressure", value: "25–42 bar" },
      { label: "Flow", value: "75–400 cfm / 2.12–6.51 m³/min" },
    ],
    industries: ["PET Blowing", "Pharmaceuticals", "High pressure testing"],
  },
  {
    id: "oil-free-medium",
    title: "Oil Free Air Compressor Medium Pressure",
    slug: "medium-pressure-oil-free-air-compressor",
    category: "oil-free",
    image: `${CDN}/2020/04/oil-free-medium-compterch-1.png`,
    description: "Low maintenance oil-free technology for clean compressed air.",
    specs: [
      { label: "Power", value: "7.5–355 HP / 5.5–250 kW" },
      { label: "Pressure", value: "2.5–20 bar" },
      { label: "Flow", value: "25–1600 cfm / 1–45.3 m³/min" },
    ],
    industries: ["Pharmaceuticals", "Food Industry", "Healthcare"],
  },
  {
    id: "piston",
    title: "Piston Air Compressor",
    slug: "piston-air-compressor",
    category: "piston",
    image: `${CDN}/2026/03/Comptech-piston-air-home-2026.png`,
    description: "Reliable piston compressors for varied pressure requirements.",
    specs: [
      { label: "Power", value: "2–50 HP / 1.5–37 kW" },
      { label: "Pressure", value: "2.8–70 bar" },
      { label: "Flow", value: "5–140 cfm / 0.14–3.96 m³/min" },
    ],
    industries: ["PET Blowing", "Pharmaceuticals", "High pressure testing"],
  },
  {
    id: "accessories",
    title: "Comptech Accessories",
    slug: "air-accessories",
    category: "accessories",
    image: `${CDN}/2026/03/Comptech-Accessories-home-2026-.png`,
    description:
      "Air dryers, line filters, and receivers for clean, dry compressed air systems.",
    specs: [
      {
        label: "Range",
        value: "Downstream & upstream pneumatic accessories",
      },
    ],
    industries: ["All industries"],
  },
];

export const heroSlides = [
  {
    title: "WORLD CLASS",
    highlight: "MANUFACTURING FACILITY",
    description:
      "With an area of 40,000 sq. meter, we use the latest technology to make sure our products are best in their segment.",
    image: images.heroSlides[0],
    tags: ["WORLD CLASS FACILITY", "OWNERSHIP", "EFFICIENCY", "PARTNERSHIP", "SERVICES"],
  },
  {
    title: "EXCELLENCE IN",
    highlight: "ENERGY SAVINGS",
    description:
      "We are committed to our vision of providing Best Energy Efficient Solutions.",
    image: images.heroSlides[1],
    tags: ["WORLD CLASS FACILITY", "EFFICIENCY", "GLOBAL PRESENCE", "PARTNERSHIP", "SERVICE"],
  },
  {
    title: "GLOBAL",
    highlight: "PRESENCE",
    description:
      "Experience the Global Network with Comptech, which is present in more than 40 Countries.",
    image: images.heroSlides[2],
    tags: ["WORLD CLASS FACILITY", "EFFICIENCY", "GLOBAL PRESENCE", "PARTNERSHIP", "SERVICE"],
  },
  {
    title: "COMPTECH'S DEALER",
    highlight: "FIRST APPROACH",
    description:
      "Partner with Comptech and get the Best solutions in the Market and be a part of our Disruptive Growth.",
    image: images.heroSlides[3],
    tags: ["WORLD CLASS FACILITY", "EFFICIENCY", "GLOBAL PRESENCE", "PARTNERSHIP", "SERVICE"],
  },
  {
    title: "WE PROVIDE",
    highlight: "MORE THAN AIR",
    description:
      "Quality and Service are one of the most focused services with the lowest Downtime provided by us.",
    image: images.heroSlides[4],
    tags: [
      "WORLD CLASS FACILITY",
      "EFFICIENCY",
      "GLOBAL PRESENCE",
      "GLOBAL PARTNERSHIP",
      "SERVICE",
    ],
  },
];

export const featureCards = [
  {
    title: "World Class Manufacturing Facility",
    description:
      "With an area of 40,000 sq. meter, we use the latest technology to make sure our products are best in their segment.",
    image: images.featureCards[0],
  },
  {
    title: "Excellence in Energy Savings",
    description:
      "We are committed to our vision of providing Best Energy Efficient Solutions.",
    image: images.featureCards[1],
  },
  {
    title: "Global Presence",
    description:
      "Experience the Global Network with Comptech, which is present in more than 40 Countries.",
    image: images.featureCards[2],
  },
  {
    title: "Comptech's Dealer First Approach",
    description:
      "Partner with Comptech and get the Best solutions in the Market and be a part of our Disruptive Growth.",
    image: images.featureCards[3],
  },
  {
    title: "We Provide More than Air",
    description:
      "Quality and Service are one of the most focused services with the lowest Downtime provided by us.",
    image: images.featureCards[4],
  },
];

export const newsItems = [
  {
    type: "NEWS",
    title:
      "Comptech initiates its further expansion after procuring 30,000 m² of Adjacent Land for making a Top of the Class manufacturing Facility.",
    image: images.news[0],
  },
  {
    type: "EVENTS",
    title:
      "Our Next Expo Details: GULFOOD MANUFACTURING 7 TO 9 NOV, 2023 DUBAI WORLD TRADE CENTRE",
    image: images.news[1],
  },
  {
    type: "NEWS",
    title:
      "Comptech Launched its 2-Stage Premium Efficiency Screw Compressors and becomes 1st Company in India to Manufacture it in India.",
    image: images.news[2],
  },
];

export const categoryLabels: Record<ProductCategory, string> = {
  all: "All Products",
  screw: "Screw Compressors",
  "oil-free": "Oil Free",
  pet: "PET Industry",
  piston: "Piston",
  accessories: "Accessories",
};
