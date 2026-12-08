export const BRAND = {
  name: "WORLD BUILDING",
  logoWordmark: "WORLDBUILDING",
  tagline: "BUILDING THE DIGITAL FUTURE.",
  subheadline:
    "We transform ideas into powerful digital experiences through innovative technology, intelligent software and creative digital solutions.",
  heroDescription:
    "We help businesses grow through digital marketing, SEO, website development, app development and custom software solutions.",
  phoneDisplay: "+91 7901394765",
  phoneRaw: "917901394765",
  whatsappBase: "https://wa.me/917901394765",
  whatsappDefaultMessage:
    "Hello WORLD BUILDING, I am interested in your digital services. Please share more details.",
  get whatsappUrl() {
    return `${this.whatsappBase}?text=${encodeURIComponent(this.whatsappDefaultMessage)}`;
  },
  address: {
    company: "WORLD BUILDING",
    building: "8/535",
    street: "Revenue Ward No. 6",
    locality: "Pandaripuram",
    city: "Ongole",
    district: "Prakasam",
    state: "Andhra Pradesh",
    pinCode: "523001",
    country: "India",
    shortFooter: "Pandaripuram, Ongole, Prakasam, Andhra Pradesh – 523001, India.",
    fullFormatted:
      "WORLD BUILDING, Building No./Flat No.: 8/535, Revenue Ward No. 6, Pandaripuram, Ongole, Prakasam, Andhra Pradesh - 523001, India",
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=8%2F535%2C+Revenue+Ward+No+6%2C+Pandaripuram%2C+Ongole%2C+Prakasam%2C+Andhra+Pradesh+523001%2C+India",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=8%2F535%2C%20Revenue%20Ward%20No%206%2C%20Pandaripuram%2C%20Ongole%2C%20Prakasam%2C%20Andhra%20Pradesh%20523001%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed",
  geo: {
    india: { lat: 20.5937, lon: 78.9629, label: "INDIA" },
    andhraPradesh: { lat: 15.9129, lon: 79.74, label: "ANDHRA PRADESH" },
    ongole: {
      lat: 15.5057,
      lon: 80.0499,
      label: "ONGOLE",
      subLabel: "ANDHRA PRADESH, INDIA",
    },
  },
} as const;

export const NAV_LINKS = [
  { id: "home", label: "HOME", href: "#home" },
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "services", label: "SERVICES", href: "#services" },
  { id: "our-work", label: "OUR WORK", href: "#our-work" },
  { id: "our-office", label: "OUR OFFICE", href: "#our-office" },
  { id: "contact", label: "CONTACT", href: "#contact" },
] as const;

export type ServiceId =
  | "digital-marketing"
  | "seo"
  | "website-development"
  | "app-development"
  | "software-development";

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  formValue: string;
  description: string;
  features: string[];
  visualCaption: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "digital-marketing",
    number: "01",
    title: "DIGITAL MARKETING",
    formValue: "Digital Marketing",
    description:
      "We help businesses reach their target audience through effective digital marketing strategies and online advertising.",
    features: [
      "Social Media Marketing",
      "Facebook Advertising",
      "Instagram Advertising",
      "Lead Generation",
      "Campaign Management",
      "Brand Promotion",
    ],
    visualCaption: "3D CAMPAIGN ANALYTICS & AD ENGINE",
  },
  {
    id: "seo",
    number: "02",
    title: "SEO",
    formValue: "SEO",
    description:
      "Improve your online visibility and help potential customers discover your business through search engines.",
    features: [
      "Search Engine Optimization",
      "Keyword Research",
      "On-Page SEO",
      "Technical SEO",
      "Website Optimization",
      "SEO Strategy",
    ],
    visualCaption: "3D SEARCH INDEXING & RANKING MATRIX",
  },
  {
    id: "website-development",
    number: "03",
    title: "WEBSITE DEVELOPMENT",
    formValue: "Website Development",
    description:
      "We create professional, responsive and modern websites that help businesses establish their online presence.",
    features: [
      "Business Websites",
      "Corporate Websites",
      "Landing Pages",
      "E-commerce Websites",
      "Website Redesign",
      "Responsive Development",
    ],
    visualCaption: "3D INTERACTIVE WEB ARCHITECTURE",
  },
  {
    id: "app-development",
    number: "04",
    title: "APP DEVELOPMENT",
    formValue: "App Development",
    description:
      "We develop modern mobile application experiences designed around business needs and customer requirements.",
    features: [
      "Android App Development",
      "iOS App Development",
      "UI/UX Design",
      "Application Integration",
      "App Maintenance",
    ],
    visualCaption: "3D CROSS-PLATFORM MOBILE INTERFACE",
  },
  {
    id: "software-development",
    number: "05",
    title: "SOFTWARE DEVELOPMENT",
    formValue: "Software Development",
    description:
      "We develop custom software solutions to help businesses improve operations, productivity and digital workflows.",
    features: [
      "Custom Software",
      "Business Management Systems",
      "Admin Dashboards",
      "CRM Solutions",
      "Automation Solutions",
      "Software Integration",
    ],
    visualCaption: "3D ENTERPRISE WORKFLOW CORE",
  },
];

export type PortfolioCategory =
  | "All"
  | "Websites"
  | "Digital Marketing"
  | "SEO"
  | "Applications"
  | "Software";

export interface DemoProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  badge: "DEMO PROJECT";
  summary: string;
  capabilities: string[];
  stack: string[];
  mockupVariant: "web" | "marketing" | "seo" | "app" | "software";
  highlights: string[];
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Websites",
  "Digital Marketing",
  "SEO",
  "Applications",
  "Software",
];

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: "demo-corp-web",
    title: "NEXUS ENTERPRISE PORTAL",
    category: "Websites",
    badge: "DEMO PROJECT",
    summary:
      "Concept corporate web architecture demonstrating responsive grid layouts, dark-mode typography, and interactive product showcases.",
    capabilities: ["Responsive Layout", "Interactive Product Views", "Lead Capture Flow"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js"],
    mockupVariant: "web",
    highlights: [
      "Modular landing and multi-page corporate structure",
      "High-contrast typographic hierarchy",
      "Accessible navigation and conversion CTAs",
    ],
  },
  {
    id: "demo-campaign-hub",
    title: "PULSE AD CAMPAIGN CONSOLE",
    category: "Digital Marketing",
    badge: "DEMO PROJECT",
    summary:
      "Sample campaign planning and social advertising mockup illustrating multi-channel creative previews and lead funnel organization.",
    capabilities: ["Social Ad Previews", "Audience Segmentation UI", "Funnel Mapping"],
    stack: ["Campaign Architecture", "Meta Ad Layouts", "Creative Studio"],
    mockupVariant: "marketing",
    highlights: [
      "Structured Facebook & Instagram creative placement frames",
      "Audience targeting workflow mockup",
      "Brand consistency and campaign calendar layout",
    ],
  },
  {
    id: "demo-seo-radar",
    title: "SEARCH VISIBILITY MATRIX",
    category: "SEO",
    badge: "DEMO PROJECT",
    summary:
      "Illustrative SEO audit and keyword mapping interface designed to organize technical health checks and on-page content structure.",
    capabilities: ["Keyword Clustering", "On-Page Audit UI", "Schema Mapping"],
    stack: ["Technical SEO", "Semantic HTML", "Structured Data"],
    mockupVariant: "seo",
    highlights: [
      "Page metadata and heading hierarchy inspector mockup",
      "Search intent keyword grouping layout",
      "Core Web Vitals readiness checklist interface",
    ],
  },
  {
    id: "demo-mobile-commerce",
    title: "AERO MOBILE EXPERIENCE",
    category: "Applications",
    badge: "DEMO PROJECT",
    summary:
      "Concept iOS and Android application UI demonstrating streamlined onboarding, card navigation, and real-time status tracking.",
    capabilities: ["Mobile UI/UX", "Gesture Navigation", "API Sync Architecture"],
    stack: ["Android", "iOS", "Cross-Platform UI", "REST APIs"],
    mockupVariant: "app",
    highlights: [
      "Thumb-friendly bottom navigation and quick actions",
      "Unified dark interface language",
      "Modular notification and profile views",
    ],
  },
  {
    id: "demo-crm-core",
    title: "COREFLOW CRM & OPERATIONS",
    category: "Software",
    badge: "DEMO PROJECT",
    summary:
      "Sample business management and CRM software interface showcasing pipeline stages, team task queues, and workflow automation.",
    capabilities: ["Pipeline Management", "Role-Based Views", "Workflow Automation"],
    stack: ["Custom Software", "Admin Dashboard", "PostgreSQL", "API Integration"],
    mockupVariant: "software",
    highlights: [
      "Structured customer enquiry & ticket tracking board",
      "Automated status notifications concept",
      "Clean administrative control panel layout",
    ],
  },
  {
    id: "demo-commerce-web",
    title: "MONOLITH STOREFRONT UI",
    category: "Websites",
    badge: "DEMO PROJECT",
    summary:
      "Sample e-commerce storefront mockup highlighting product filtering, fast cart drawer interactions, and clean mobile checkout.",
    capabilities: ["Catalog Filtering", "Slide-Over Cart", "Responsive Checkout"],
    stack: ["Next.js", "TypeScript", "E-Commerce UI"],
    mockupVariant: "web",
    highlights: [
      "High-contrast monochrome product showcase",
      "Streamlined category and variant controls",
      "Mobile-first responsive product cards",
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "BUSINESS-FOCUSED SOLUTIONS",
    description:
      "Every digital strategy, website, and software module is structured around practical business objectives and measurable operational clarity.",
    iconType: "target" as const,
  },
  {
    number: "02",
    title: "MODERN TECHNOLOGY",
    description:
      "We build with contemporary web, mobile, and cloud engineering stacks designed for speed, maintainability, and clean scalability.",
    iconType: "cpu" as const,
  },
  {
    number: "03",
    title: "CREATIVE APPROACH",
    description:
      "Distinctive visual craft, futuristic interface geometry, and purposeful motion that help brands stand out in crowded digital markets.",
    iconType: "sparkles" as const,
  },
  {
    number: "04",
    title: "PROFESSIONAL EXECUTION",
    description:
      "Structured project phases, clear communication, and disciplined engineering standards from initial discovery through final launch.",
    iconType: "shield" as const,
  },
  {
    number: "05",
    title: "RESPONSIVE SUPPORT",
    description:
      "Direct communication channels and dependable post-delivery maintenance so your digital systems stay reliable as your business evolves.",
    iconType: "headset" as const,
  },
  {
    number: "06",
    title: "CUSTOM DEVELOPMENT",
    description:
      "Tailored websites, applications, CRM tools, and automated workflows engineered around your exact requirements rather than rigid templates.",
    iconType: "layers" as const,
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "DISCOVERY",
    description: "Understand the client's business and requirements.",
  },
  {
    step: "02",
    title: "STRATEGY",
    description: "Prepare a suitable digital strategy and project plan.",
  },
  {
    step: "03",
    title: "DESIGN",
    description: "Create professional designs and user experiences.",
  },
  {
    step: "04",
    title: "DEVELOPMENT",
    description: "Build and test the required digital solution.",
  },
  {
    step: "05",
    title: "DELIVERY",
    description: "Deliver the completed project and provide agreed support.",
  },
];

export const SERVICE_DROPDOWN_OPTIONS = [
  "Digital Marketing",
  "SEO",
  "Website Development",
  "App Development",
  "Software Development",
  "Other",
] as const;
