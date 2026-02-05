import { NavItem, StatItem, ProgramItem, StoryItem, TeamMember } from './types';
import { 
  Sprout, 
  Sun, 
  Droplets, 
  Users, 
  Globe, 
  Recycle,
  BookOpen
} from 'lucide-react';

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Get Involved', href: '#involved' },
];

export const HERO_CONTENT = {
  title: "Together for a Better Planet",
  subtitle: "Empowering global communities through environmental action, sustainable living, and innovation.",
};

export const MISSION_STATEMENT = "Saving the planet, one bold idea (and reusable coffee cup) at a time - because future us deserves a cooler Earth, not a hotter mess.";

export const STATS: StatItem[] = [
  { value: "3,000+", label: "Lives Touched", description: "Direct positive impact on individuals." },
  { value: "150,000", label: "Trees Planted", description: "Reforestation efforts across zones." },
  { value: "18", label: "Countries", description: "Global presence and partnerships." },
  { value: "3M+", label: "Liters Clean Water", description: "Provided to communities in need." },
];

export const PROGRAMS: ProgramItem[] = [
  {
    title: "Environmental Education",
    description: "Equipping young minds with tools to understand climate change and biodiversity. Includes Eco-schools programs across 5 countries.",
    icon: BookOpen,
    sdgs: ["SDG 4", "SDG 13"]
  },
  {
    title: "Sustainable Agriculture",
    description: "Supporting farmers with nature-friendly methods, organic co-ops, and water-saving irrigation pilots.",
    icon: Sprout,
    sdgs: ["SDG 2", "SDG 12"]
  },
  {
    title: "Clean Energy",
    description: "Promoting affordable renewable solutions like solar-powered centers and microgrids in off-grid villages.",
    icon: Sun,
    sdgs: ["SDG 7", "SDG 9"]
  },
  {
    title: "Conservation",
    description: "Reforestation, wildlife corridor mapping, and community-led river cleanup initiatives.",
    icon: Droplets,
    sdgs: ["SDG 15", "SDG 6"]
  },
  {
    title: "Innovation & Infrastructure",
    description: "Green tech pilots, smart waste systems, and collaborations with startups for sustainable innovation.",
    icon: Recycle,
    sdgs: ["SDG 9", "SDG 11"]
  },
  {
    title: "Justice & Equality",
    description: "Advocacy campaigns on justice, inclusion, and governance ensuring no one is left behind.",
    icon: Users,
    sdgs: ["SDG 16", "SDG 17"]
  }
];

export const STORIES: StoryItem[] = [
  {
    title: "Anita's Eco-Bricks",
    snippet: "The teacher who convinced her whole village to swap plastic bags for eco-bricks. The result? Playgrounds that make kids smile.",
    author: "Green Guardian",
    imageSeed: 101
  },
  {
    title: "Solar for Rural Rajasthan",
    snippet: "In the village of Arawali, solar microgrids installed by GNBP brought 24/7 electricity to 130 households.",
    author: "Impact Report",
    imageSeed: 102
  },
  {
    title: "Eco-Education in Uganda",
    snippet: "With hands-on environmental curriculum, children became change agents in their own schools and homes.",
    author: "Global Team",
    imageSeed: 103
  }
];

export const TEAM: TeamMember[] = [
  { name: "Amit Sharma", role: "Program Director", imageSeed: 201 },
  { name: "Priya Menon", role: "Communications Manager", imageSeed: 202 },
  { name: "Neha Reddy", role: "Outreach Coordinator", imageSeed: 203 },
];

export const CONTACT_INFO = {
  address: "C - 20, G Block Rd, Bandra Kurla Complex, Mumbai, Maharashtra 400051",
  email: "connect@gnbp.org",
  phone: "+91 000 000 0000"
};