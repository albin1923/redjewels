export type DivisionKey = "ventures" | "mens" | "womens" | "constructions";

export interface GalleryItem {
  id: string;
  division: Exclude<DivisionKey, "ventures">;
  title: string;
  category: string;
  date: string;
  location: string;
  image: string;
  description: string;
}

export interface AchievementItem {
  id: string;
  division: "mens" | "womens";
  year: string;
  title: string;
  competition: string;
  detail: string;
  image: string;
}

export interface SeasonRecord {
  id: string;
  division: "mens" | "womens";
  season: string;
  squad: string;
  league: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  position: string;
  highlight: string;
}

export interface ConstructionProject {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Sports Infrastructure" | "Structural Civil";
  location: string;
  status: "Completed" | "Ongoing" | "Upcoming";
  area: string;
  year: string;
  image: string;
  summary: string;
}

export interface EnquiryItem {
  id: string;
  division: string;
  source: "ventures" | "mens" | "womens" | "constructions";
  name: string;
  email?: string;
  phone?: string;
  subject?: string;
  meta?: Record<string, string>;
  message: string;
  status: "New" | "Contacted" | "Resolved";
  createdAt: string;
}

export const COMPANY_INFO = {
  name: "Red Jewels Ventures Pvt. Ltd.",
  shortName: "Red Jewels Ventures",
  tagline: "We Shape The Future",
  established: "2026",
  academyRoots: "Grassroots Origins · Kottayam",
  history:
    "The group's journey began on the pitch as Red Jewels Football Academy. As the academy grew into a recognised name across Kottayam, family-led civil contracting work was formally registered with the government and later consolidated under one parent company — Red Jewels Ventures Pvt. Ltd. — uniting Red Jewels Builders & Constructions and Red Jewels Football Academy under a single umbrella.",
  venturesVision:
    "To evolve into a benchmark quality brand — recognised for trust, precision, and lasting value across every division we operate.",
  venturesMission:
    "To bring all our ventures — Men's Football, Women's Football, and Builders & Constructions — under one parent umbrella, organising and operating every arm with professional discipline.",
  footballVision:
    "Football must be open to every age, social class, and financial background without discrimination. Through fee reductions, scholarships, and sponsorships for families facing hardship, we ensure not a single child loses an opportunity — while developing Kottayam into a premier footballing hub.",
  footballMission:
    "To provide structured facilities and coaching that take footballers across Kottayam to a professional level and into professional clubs.",
  buildersVision:
    "Quality within reach. A home is a lifelong dream built through years of hard work — our vision is to deliver durable, high-quality homes and structures while keeping costs within an affordable budget.",
  brandNameReason:
    "Red Jewels had already earned deep recognition across Kottayam through our football academy. Carrying that same trusted name into Builders & Constructions and Red Jewels Ventures ensures people can recognise and access every service effortlessly.",
  founder: "Joji John",
  hqAddress: "Kallupalthinkal, Manganam P.O, Kottayam, Kerala 686018",
  academyAddress: "Girideepam School Campus, Kalathipady, Vadavathoor, Kottayam, Kerala 686010",
  phoneVentures: "+91 96334 24729",
  phoneAcademy: "+91 77365 01115",
  whatsappNumber: "919633424729",
  email: "info@redjewelsventures.com",
  emailAcademy: "academy@redjewelsventures.com",
  emailConstructions: "constructions@redjewelsventures.com",
  developerCredit: "NoxusDynamics LLP",
  socials: {
    instagram: "https://instagram.com/redjewelsfc",
    facebook: "https://facebook.com/redjewelsventures",
    youtube: "https://youtube.com/@redjewelsventures",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=Manganam,+Kottayam,+Kerala+686018&output=embed",
};

export const GROUP_PILLARS = [
  {
    code: "01",
    scope: "Parent Umbrella",
    title: "One Company, Unified Standards",
    summary: COMPANY_INFO.venturesMission,
    badge: "Ventures Mission",
  },
  {
    code: "02",
    scope: "Football For All",
    title: "Scholarships & Zero Discrimination",
    summary:
      "Open to every age and financial background — offering fee reductions, scholarships, and sponsorships so no talented player in Kottayam misses out.",
    badge: "Academy Vision",
  },
  {
    code: "03",
    scope: "Pro Pathway",
    title: "Kottayam to Professional Clubs",
    summary: COMPANY_INFO.footballMission,
    badge: "Academy Mission",
  },
  {
    code: "04",
    scope: "Red Jewels Builders",
    title: "Dream Homes, Affordable Quality",
    summary: COMPANY_INFO.buildersVision,
    badge: "Builders Vision",
  },
];

export const SUBDIVISIONS = [
  {
    key: "mens" as const,
    index: "01",
    name: "Men's Football Academy",
    shortName: "Men's Academy",
    subdomain: "mens.redjewelsventures.com",
    path: "/mens-football",
    location: "Kalathipady & Manganam, Kottayam",
    established: "Residential & Grassroots",
    summary:
      "Structured youth development across U10, U15, U17, and U19 squads with residential boarding, fee-support scholarships, tactical analysis, and pro-club pathways.",
    stats: [
      { label: "Age Groups", value: "U10 – U19" },
      { label: "Access", value: "Scholarships Open" },
    ],
    image: "/images/photos/mens-hero.jpg",
    logo: "/images/red-jewels-ventures-logo.jpg",
  },
  {
    key: "womens" as const,
    index: "02",
    name: "Women's Football Academy",
    shortName: "Women's Academy (RFA)",
    subdomain: "womens.redjewelsventures.com",
    path: "/womens-football",
    location: "RFA Kottayam, Kerala",
    established: "Dedicated Women's Wing",
    summary:
      "Kottayam's inclusive women's football pathway building technical mastery, athletic conditioning, sponsorship support, and Kerala Women's League representation.",
    stats: [
      { label: "Squads", value: "U17, U19 & Senior" },
      { label: "League", value: "KWL Pathway" },
    ],
    image: "/images/photos/womens-hero.jpg",
    logo: "/images/red-jewels-womens-logo.jpg",
  },
  {
    key: "constructions" as const,
    index: "03",
    name: "Red Jewels Constructions",
    shortName: "Constructions & Builders",
    subdomain: "constructions.redjewelsventures.com",
    path: "/constructions",
    location: "Kottayam & Central Travancore",
    established: "Affordable Quality Builds",
    summary:
      "Quality dream homes on affordable budgets alongside commercial complexes and FIFA-grade synthetic turf arenas engineered across Kottayam and Central Kerala.",
    stats: [
      { label: "Promise", value: "Affordable Quality" },
      { label: "Region", value: "Kottayam, KL" },
    ],
    image: "/images/photos/constructions-hero.jpg",
    logo: "/images/red-jewels-ventures-logo.jpg",
  },
];

export const GOOGLE_REVIEWS = [
  {
    id: "rev-1",
    author: "Arjun Nair",
    role: "Parent · U15 Residential Batch",
    rating: 5,
    date: "2 months ago",
    text: "Disciplined coaching and proper ground facilities at Kalathipady. My son's ball control and match awareness improved noticeably within one season.",
  },
  {
    id: "rev-2",
    author: "Sneha Thomas",
    role: "Player · Women's Academy (RFA)",
    rating: 5,
    date: "1 month ago",
    text: "Rare to find a dedicated women's football setup in Kottayam with serious tactical sessions, fitness tracking, and safe hostel support.",
  },
  {
    id: "rev-3",
    author: "Mathew Kurian",
    role: "Client · Manganam Commercial Build",
    rating: 5,
    date: "3 weeks ago",
    text: "Joji John's construction team delivered our structural work in Manganam on schedule with transparent billing and solid concrete finishing.",
  },
];

export const INITIAL_SEASONS: SeasonRecord[] = [
  {
    id: "ms-1",
    division: "mens",
    season: "2025–26",
    squad: "U19 Senior Youth",
    league: "KFA Youth Championship",
    played: 14,
    won: 10,
    drawn: 2,
    lost: 2,
    goalsFor: 31,
    position: "2nd — Zonal",
    highlight: "Qualified for Kerala State Super Six Knockout",
  },
  {
    id: "ms-2",
    division: "mens",
    season: "2025–26",
    squad: "U17 Academy",
    league: "Kottayam District Youth League",
    played: 12,
    won: 9,
    drawn: 2,
    lost: 1,
    goalsFor: 28,
    position: "Champions",
    highlight: "Unbeaten home record at Girideepam Campus Pitch",
  },
  {
    id: "ms-3",
    division: "mens",
    season: "2024–25",
    squad: "U15 Grassroots",
    league: "AIFF Sub-Junior Zonal",
    played: 10,
    won: 7,
    drawn: 1,
    lost: 2,
    goalsFor: 22,
    position: "Semi-Finalists",
    highlight: "3 players scouted for Kerala State Sub-Junior Camp",
  },
  {
    id: "ws-1",
    division: "womens",
    season: "2025–26",
    squad: "RFA Senior Women",
    league: "Kerala Women's League (KWL) Qualifiers",
    played: 10,
    won: 7,
    drawn: 2,
    lost: 1,
    goalsFor: 24,
    position: "2nd — Central Zone",
    highlight: "Best defensive record in Central Kerala qualifiers",
  },
  {
    id: "ws-2",
    division: "womens",
    season: "2025–26",
    squad: "RFA U19 Girls",
    league: "Kottayam Inter-District Cup",
    played: 8,
    won: 7,
    drawn: 0,
    lost: 1,
    goalsFor: 21,
    position: "Champions",
    highlight: "4–1 victory in the Kottayam Municipal Stadium Final",
  },
  {
    id: "ws-3",
    division: "womens",
    season: "2024–25",
    squad: "RFA U17 Girls",
    league: "State Girls Development Shield",
    played: 9,
    won: 6,
    drawn: 2,
    lost: 1,
    goalsFor: 18,
    position: "Runners-Up",
    highlight: "Golden Boot awarded to RFA forward line (11 goals)",
  },
];

export const INITIAL_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-m1",
    division: "mens",
    year: "2026",
    title: "Kottayam District U17 Champions",
    competition: "KFA District Youth League",
    detail: "Finished top of the table with 28 goals scored across 12 matches and zero home defeats.",
    image: "/images/photos/mens-match.jpg",
  },
  {
    id: "ach-m2",
    division: "mens",
    year: "2025",
    title: "Central Travancore Floodlit 7s Winners",
    competition: "All-Kerala Invitational Cup",
    detail: "First-team academy squad lifted the trophy under floodlights in Kottayam.",
    image: "/images/photos/mens-training.jpg",
  },
  {
    id: "ach-w1",
    division: "womens",
    year: "2026",
    title: "Kottayam Inter-District Women's Champions",
    competition: "RFA Kottayam Senior & U19",
    detail: "Red Jewels Women's Football Academy clinched the district crown with a 4–1 win in the final.",
    image: "/images/photos/womens-match.jpg",
  },
  {
    id: "ach-w2",
    division: "womens",
    year: "2025",
    title: "State Girls Development Shield Runners-Up",
    competition: "Kerala Women's Grassroots Pathway",
    detail: "Five RFA Kottayam players selected for Kerala State Youth Coaching Camp.",
    image: "/images/photos/womens-training.jpg",
  },
];

export const INITIAL_PROJECTS: ConstructionProject[] = [
  {
    id: "cp-1",
    title: "Kalathipady Floodlit Turf & Training Complex",
    category: "Sports Infrastructure",
    location: "Kalathipady, Kottayam",
    status: "Completed",
    area: "34,000 sq.ft",
    year: "2025",
    image: "/images/photos/stadium-pitch.jpg",
    summary:
      "FIFA-grade synthetic turf pitch with French drainage, 4-mast LED floodlighting, player dugouts, and perimeter fencing.",
  },
  {
    id: "cp-2",
    title: "Manganam Crimson Commercial Arcade",
    category: "Commercial",
    location: "Manganam P.O, Kottayam",
    status: "Ongoing",
    area: "18,500 sq.ft",
    year: "2026",
    image: "/images/photos/constructions-commercial.jpg",
    summary:
      "Three-storey reinforced concrete commercial hub featuring curtain-wall glazing, basement parking, and retail bays.",
  },
  {
    id: "cp-3",
    title: "Vadavathoor Contemporary Residences",
    category: "Residential",
    location: "Vadavathoor, Kottayam",
    status: "Completed",
    area: "4,200 sq.ft",
    year: "2025",
    image: "/images/photos/constructions-residential.jpg",
    summary:
      "Custom tropical-modernist villa built with exposed concrete planes, rainwater harvesting, and natural cross-ventilation.",
  },
  {
    id: "cp-4",
    title: "Ettumanoor Sub-Base & Structural Works",
    category: "Structural Civil",
    location: "Ettumanoor, Kottayam",
    status: "Ongoing",
    area: "26,000 sq.ft",
    year: "2026",
    image: "/images/photos/constructions-concrete.jpg",
    summary:
      "Deep foundation piling, retaining walls, and multi-bay RCC slab engineering for an institutional campus.",
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: "gal-1",
    division: "mens",
    title: "Pre-Match Tactical Lineup — Men's First XI",
    category: "Matchday",
    date: "2026-10-18",
    location: "Kottayam Municipal Ground",
    image: "/images/photos/mens-hero.jpg",
    description: "Men's Football Academy squad ahead of the KFA Zonal fixture.",
  },
  {
    id: "gal-2",
    division: "womens",
    title: "RFA Kottayam — Match Action",
    category: "Women's League",
    date: "2026-10-12",
    location: "Kalathipady Turf, Kottayam",
    image: "/images/photos/womens-hero.jpg",
    description: "High-tempo midfield press during the Kerala Women's League qualifier.",
  },
  {
    id: "gal-3",
    division: "constructions",
    title: "Tower Crane & RCC Superstructure",
    category: "Civil Engineering",
    date: "2026-09-29",
    location: "Manganam, Kottayam",
    image: "/images/photos/constructions-hero.jpg",
    description: "Active vertical construction phase for Red Jewels Commercial Arcade.",
  },
  {
    id: "gal-4",
    division: "mens",
    title: "Evening Floodlit Youth Session",
    category: "Training",
    date: "2026-09-15",
    location: "Girideepam Campus, Kottayam",
    image: "/images/photos/mens-training.jpg",
    description: "U17 and U19 residential batches in small-sided tactical drills.",
  },
  {
    id: "gal-5",
    division: "womens",
    title: "RFA Captains — Inter-District Final",
    category: "Achievements",
    date: "2026-08-24",
    location: "Kottayam",
    image: "/images/photos/womens-match.jpg",
    description: "Pre-kickoff coin toss before RFA Kottayam's 4–1 championship win.",
  },
  {
    id: "gal-6",
    division: "constructions",
    title: "Foundation Concrete & Sub-Base",
    category: "Structural",
    date: "2026-08-05",
    location: "Ettumanoor, Kottayam",
    image: "/images/photos/constructions-concrete.jpg",
    description: "Precision reinforcement and concrete pour inspection.",
  },
  {
    id: "gal-7",
    division: "constructions",
    title: "Vadavathoor Modern Villa Facade",
    category: "Residential",
    date: "2026-07-19",
    location: "Vadavathoor, Kottayam",
    image: "/images/photos/constructions-residential.jpg",
    description: "Completed architectural elevation with minimalist black-and-white lines.",
  },
  {
    id: "gal-8",
    division: "mens",
    title: "Rainy Evening Cup Clash",
    category: "Matchday",
    date: "2026-07-02",
    location: "Kottayam",
    image: "/images/photos/mens-match.jpg",
    description: "Monsoon conditions test resilience during the Kerala District Cup.",
  },
];
