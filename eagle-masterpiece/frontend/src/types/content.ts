export type PublicationStatus = "draft" | "published";

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  businessValue: string[];
  keyAreas: string[];
  image?: string;
  status: PublicationStatus;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  overview: string;
  objectives: string[];
  challenge: string;
  approach: string;
  outcomes: string[];
  images: string[];
  relatedProjectSlugs: string[];
  status: PublicationStatus;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  author?: string;
  publishedAt?: string;
  category: string;
  coverImage?: string;
  content: string;
  relatedArticleSlugs: string[];
  status: PublicationStatus;
};

export type ContactEnquiry = {
  fullName: string;
  email: string;
  phone?: string;
  organisation?: string;
  enquiryType: "general" | "partnership" | "consultation";
  subject: string;
  message: string;
};
