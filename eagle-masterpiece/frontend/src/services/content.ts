import type { Article, Project, Service } from "@/types/content";

/**
 * These API-shaped sources deliberately start empty. Django will become the
 * source of truth for published content once its public endpoints are added.
 */
export const publishedServices: Service[] = [];
export const publishedProjects: Project[] = [];
export const publishedArticles: Article[] = [];
