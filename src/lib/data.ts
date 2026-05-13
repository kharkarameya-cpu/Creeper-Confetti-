// ============================================
// STUCO FRCRCE — Content Data
// ============================================

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Council", href: "#council" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export interface EventData {
  id: string;
  name: string;
  type: string;
  tagline: string;
  description: string;
  location: string;
  dateLabel: string;
  tone: string;
  image: string;
}

export const EVENTS: EventData[] = [
  {
    id: "euphoria",
    name: "Euphoria",
    type: "Cultural Fest",
    tagline: "Feel every beat",
    description:
      "A campus-spanning celebration of music, dance, drama, and art with headline performances.",
    location: "FRCRCE Grounds, Bandra",
    dateLabel: "FEB 24",
    tone: "#e9e1d1",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "athlead",
    name: "Athlead",
    type: "Intra-College Sports",
    tagline: "Compete within. Rise above.",
    description:
      "House rivalries across football, cricket, basketball, and more for campus glory.",
    location: "FRCRCE Sports Complex",
    dateLabel: "AUG 24",
    tone: "#e3dccb",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "athlos",
    name: "Athlos",
    type: "Inter-College Sports",
    tagline: "The city watches. We deliver.",
    description:
      "FRCRCE teams face Mumbai's finest in marquee championships that define legacy.",
    location: "Various Venues, Mumbai",
    dateLabel: "SEP 24",
    tone: "#ded8c6",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "crescendo",
    name: "Crescendo",
    type: "Technical Fest",
    tagline: "Build. Break. Innovate.",
    description:
      "Hackathons, showcases, and workshops that turn bold ideas into working prototypes.",
    location: "FRCRCE Campus",
    dateLabel: "NOV 24",
    tone: "#d9ddc9",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
  },
];

export interface CouncilMember {
  name: string;
  role: string;
  category: "senior" | "junior";
  socials: {
    instagram?: string;
    linkedin?: string;
    whatsapp?: string;
    github?: string;
  };
}

export const SENIOR_COUNCIL: CouncilMember[] = [
  {
    name: "[MEMBER NAME]",
    role: "President",
    category: "senior",
    socials: { instagram: "#", linkedin: "#", github: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "General Secretary",
    category: "senior",
    socials: { instagram: "#", linkedin: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "Cultural Secretary",
    category: "senior",
    socials: { instagram: "#", linkedin: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "Technical Secretary",
    category: "senior",
    socials: { instagram: "#", linkedin: "#", github: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "Finance Secretary",
    category: "senior",
    socials: { instagram: "#", linkedin: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "Boys Sports Secretary",
    category: "senior",
    socials: { instagram: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "Girls Sports Secretary",
    category: "senior",
    socials: { instagram: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "Film & Music Secretary",
    category: "senior",
    socials: { instagram: "#", linkedin: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "Societies Secretary",
    category: "senior",
    socials: { instagram: "#", linkedin: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "PR Head",
    category: "senior",
    socials: { instagram: "#", linkedin: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "Marketing Head",
    category: "senior",
    socials: { instagram: "#", linkedin: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "Design Head",
    category: "senior",
    socials: { instagram: "#", linkedin: "#", github: "#" },
  },
  {
    name: "[MEMBER NAME]",
    role: "IIC Head",
    category: "senior",
    socials: { instagram: "#", linkedin: "#" },
  },
];

export const JUNIOR_COUNCIL: CouncilMember[] = [
  { name: "[MEMBER NAME]", role: "Sports Rep", category: "junior", socials: { instagram: "#" } },
  { name: "[MEMBER NAME]", role: "Sports Rep", category: "junior", socials: { instagram: "#" } },
  { name: "[MEMBER NAME]", role: "Film Rep", category: "junior", socials: { instagram: "#" } },
  { name: "[MEMBER NAME]", role: "Film Rep", category: "junior", socials: { instagram: "#" } },
  { name: "[MEMBER NAME]", role: "Cultural Rep", category: "junior", socials: { instagram: "#" } },
  { name: "[MEMBER NAME]", role: "Cultural Rep", category: "junior", socials: { instagram: "#" } },
  { name: "[MEMBER NAME]", role: "Technical Rep", category: "junior", socials: { instagram: "#", github: "#" } },
  { name: "[MEMBER NAME]", role: "Technical Rep", category: "junior", socials: { instagram: "#", github: "#" } },
  { name: "[MEMBER NAME]", role: "Societies Rep", category: "junior", socials: { instagram: "#" } },
  { name: "[MEMBER NAME]", role: "Societies Rep", category: "junior", socials: { instagram: "#" } },
  { name: "[MEMBER NAME]", role: "IIC Rep", category: "junior", socials: { instagram: "#" } },
  { name: "[MEMBER NAME]", role: "IIC Rep", category: "junior", socials: { instagram: "#" } },
];

export const STATS = [
  { value: 50, suffix: "+", label: "Events Organized" },
  { value: 21, suffix: "+", label: "Council Members" },
  { value: 25, suffix: "+", label: "Clubs Associated" },
  { value: 13, suffix: "+", label: "Years of Legacy" },
] as const;

export const GALLERY_ITEMS = [
  { id: 1, caption: "Crescendo 2024 — Opening Ceremony", aspect: "landscape" as const },
  { id: 2, caption: "CRMD Finals", aspect: "portrait" as const },
  { id: 3, caption: "Euphoria Night Stage", aspect: "landscape" as const },
  { id: 4, caption: "Council Inauguration", aspect: "square" as const },
  { id: 5, caption: "Athlos Championship", aspect: "landscape" as const },
  { id: 6, caption: "Cultural Night", aspect: "portrait" as const },
  { id: 7, caption: "Hackathon Winners", aspect: "square" as const },
  { id: 8, caption: "Sports Day Finals", aspect: "landscape" as const },
  { id: 9, caption: "Annual Group Photo", aspect: "landscape" as const },
  { id: 10, caption: "Workshop Session", aspect: "portrait" as const },
];

export const THEME_CONFIG = {
  "1": {
    name: "Dark Futuristic",
    description: "Electric violet on deep black",
  },
  "2": {
    name: "Clean Editorial",
    description: "Charcoal and ink on white",
  },
  "3": {
    name: "Notion Warm",
    description: "Black ink on warm paper",
  },
} as const;
