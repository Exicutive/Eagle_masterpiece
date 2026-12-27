import type { Metadata } from "next";
import { ContentUnavailable } from "@/components/ui/content-unavailable";

export const metadata: Metadata = { title: "Project" };
export const instant = false;
export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) { await params; return <ContentUnavailable backHref="/projects" backLabel="Back to projects" contentLabel="Project" />; }
