import type { LucideIcon } from "lucide-react";
import {
  Briefcase,
  Compass,
  Handshake,
  Lightbulb,
  Presentation,
  Sprout,
} from "lucide-react";

export const homepageContent = {
  hero: {
    eyebrow: "Eagle Masterpiece Limited",
    headline: "Official company positioning to be confirmed.",
    introduction:
      "Eagle Masterpiece Limited is a consulting, business and social enterprise organisation associated with Lagos, Nigeria.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85",
  },
  impactImage:
    "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=85",
} as const;

export type ProposedService = {
  icon: LucideIcon;
  title: string;
};

export const proposedServices: ProposedService[] = [
  { icon: Briefcase, title: "Business consulting" },
  { icon: Compass, title: "Management consulting" },
  { icon: Presentation, title: "Financial and tax advisory" },
  { icon: Lightbulb, title: "Strategic planning" },
  { icon: Handshake, title: "Training and capacity development" },
  { icon: Sprout, title: "Social enterprise initiatives" },
];

export const proposedApproach = [
  {
    number: "01",
    title: "Understand the context",
    description: "A proposed starting point centred on listening, framing the brief and clarifying priorities.",
  },
  {
    number: "02",
    title: "Shape a practical direction",
    description: "A proposed way of aligning people, opportunity and next steps around a well-defined objective.",
  },
  {
    number: "03",
    title: "Support meaningful progress",
    description: "A proposed focus on clear actions, useful learning and responsible follow-through.",
  },
] as const;

export const placeholderProjects = [
  { category: "Project profile", title: "Case study to be confirmed" },
  { category: "Project profile", title: "Case study to be confirmed" },
] as const;

export const placeholderInsights = [
  "Insights will appear here once published.",
  "Company updates will appear here once published.",
  "Research and perspectives will appear here once published.",
] as const;
