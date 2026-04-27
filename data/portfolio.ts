import {
  AreaChart,
  BadgeCheck,
  BarChart3,
  Blocks,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Compass,
  Cuboid,
  Gauge,
  Layers3,
  LineChart,
  MonitorSmartphone,
  PenTool,
  Rocket,
  Sparkles,
  Workflow
} from "lucide-react";

export const contactEmail = "parthiv.savarram@gmail.com";

export const navItems = [
  { label: "Profile", href: "#about" },
  { label: "Expertise", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" }
];

export const proofPoints = [
  { value: "Data", label: "Analysis mindset" },
  { value: "Web", label: "Modern interfaces" },
  { value: "3D", label: "Interactive visuals" },
  { value: "UX", label: "Business clarity" }
];

export const skillItems = [
  {
    title: "Data Analysis",
    description: "Interpreting patterns, shaping insights, and turning information into business-ready narratives.",
    icon: AreaChart
  },
  {
    title: "Web Design",
    description: "Premium layouts with calm spacing, crisp hierarchy, and a refined high-end visual language.",
    icon: PenTool
  },
  {
    title: "Frontend Development",
    description: "Reusable React and TypeScript interfaces built around performance, responsiveness, and clarity.",
    icon: Code2
  },
  {
    title: "3D Web Experiences",
    description: "Subtle WebGL moments that make a website feel memorable without damaging usability.",
    icon: Cuboid
  },
  {
    title: "Business Websites",
    description: "Trust-focused pages for businesses that need a polished, conversion-aware digital presence.",
    icon: BriefcaseBusiness
  },
  {
    title: "UI/UX Design",
    description: "Flows, sections, and interactions designed to help visitors understand and act quickly.",
    icon: Compass
  }
];

export const serviceItems = [
  {
    title: "Portfolio Websites",
    description: "Personal brands that look credible, distinct, and ready for serious opportunities.",
    icon: BadgeCheck
  },
  {
    title: "Business Websites",
    description: "Professional service sites with strong positioning, fast scanning, and clear contact routes.",
    icon: MonitorSmartphone
  },
  {
    title: "Landing Pages",
    description: "Focused pages for campaigns, launches, offers, and lead generation.",
    icon: Rocket
  },
  {
    title: "Interactive 3D Websites",
    description: "Motion-led hero sections and WebGL details that create a premium first impression.",
    icon: Layers3
  },
  {
    title: "Data-Driven Dashboards",
    description: "Clean analytical interfaces that make metrics easier to understand and discuss.",
    icon: LineChart
  }
];

export const projectItems = [
  {
    title: "Aurum Intelligence",
    category: "Analytics Dashboard",
    summary:
      "A refined executive dashboard concept for tracking performance signals, conversion paths, and operational health.",
    result: "Sharper decision flow",
    stack: ["React", "Data Viz", "UX Systems"],
    accent: "cyan"
  },
  {
    title: "NOVA Identity",
    category: "Premium Portfolio",
    summary:
      "A cinematic portfolio framework built around strong positioning, animated case studies, and elegant contact moments.",
    result: "High-trust presence",
    stack: ["Next.js", "Motion", "Brand"],
    accent: "iris"
  },
  {
    title: "Vector Business",
    category: "Service Website",
    summary:
      "A conversion-aware business website structure with crisp service messaging, credibility blocks, and fast navigation.",
    result: "Lead-ready design",
    stack: ["Strategy", "Frontend", "SEO"],
    accent: "mint"
  },
  {
    title: "Orbital WebGL",
    category: "3D Experience",
    summary:
      "An immersive landing concept using subtle real-time 3D interaction to make product storytelling feel premium.",
    result: "Memorable launch",
    stack: ["Three.js", "R3F", "WebGL"],
    accent: "champagne"
  }
];

export const processItems = [
  {
    title: "Discover",
    text: "Clarify the audience, goals, and business message before the visual system is designed.",
    icon: BrainCircuit
  },
  {
    title: "Design",
    text: "Create a polished interface direction with strong hierarchy, clean spacing, and premium motion.",
    icon: Sparkles
  },
  {
    title: "Develop",
    text: "Build with reusable components, responsive layouts, and interaction details that feel intentional.",
    icon: Blocks
  },
  {
    title: "Refine",
    text: "Review performance, mobile behavior, content clarity, and every contact path before launch.",
    icon: Gauge
  }
];

export const marqueeItems = [
  "Web Design",
  "Frontend Development",
  "Data Analysis",
  "Business Websites",
  "Interactive 3D",
  "Dashboards",
  "UI/UX Design",
  "Landing Pages"
];

export const credentials = [
  { icon: BarChart3, label: "Data Analysis student", value: "University of Messina" },
  { icon: Workflow, label: "Approach", value: "Strategy, design, development" },
  { icon: Cuboid, label: "Signature", value: "Modern motion and 3D interfaces" }
];
