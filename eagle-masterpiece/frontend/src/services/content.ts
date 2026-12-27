import { apiFetch } from "@/lib/api";
import type { Article, Category, CompanyProfile, ImpactStory, Initiative, Paginated, Project, Service, TeamMember } from "@/types/content";

const query = (params?: Record<string, string | number | boolean | undefined>) => {
  const searchParams = new URLSearchParams();
  Object.entries(params ?? {}).forEach(([key, value]) => { if (value !== undefined && value !== "") searchParams.set(key, String(value)); });
  const text = searchParams.toString();
  return text ? `?${text}` : "";
};

export const getCompanyProfile = () => apiFetch<CompanyProfile>("/company/");
export const getServices = (params?: { category__slug?: string; search?: string }) => apiFetch<Paginated<Service>>(`/services/${query(params)}`);
export const getService = (slug: string) => apiFetch<Service>(`/services/${slug}/`);
export const getProjects = (params?: { category__slug?: string; featured?: boolean; search?: string }) => apiFetch<Paginated<Project>>(`/projects/${query(params)}`);
export const getProject = (slug: string) => apiFetch<Project>(`/projects/${slug}/`);
export const getProjectCategories = () => apiFetch<Paginated<Category>>("/project-categories/");
export const getArticles = (params?: { category__slug?: string; tags__slug?: string; featured?: boolean; search?: string }) => apiFetch<Paginated<Article>>(`/articles/${query(params)}`);
export const getArticle = (slug: string) => apiFetch<Article>(`/articles/${slug}/`);
export const getBlogCategories = () => apiFetch<Paginated<Category>>("/blog-categories/");
export const getInitiatives = () => apiFetch<Paginated<Initiative>>("/impact-initiatives/");
export const getImpactStories = () => apiFetch<Paginated<ImpactStory>>("/impact-stories/");
export const getTeam = (profile_type?: "leadership" | "team") => apiFetch<Paginated<TeamMember>>(`/team/${query({ profile_type })}`);
