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
    headline: "Building Business Excellence. Advancing Sustainable Impact.",
    introduction:
      "Eagle Masterpiece Limited brings together business insight, strategic thinking, professional development and social enterprise to support organisations, individuals and communities in pursuing meaningful progress.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=85",
  },
  impactImage:
    "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=85",
  teamImage:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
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
  { category: "Project profile", title: "Verified case study — pending approval" },
  { category: "Project profile", title: "Verified engagement — pending approval" },
] as const;
