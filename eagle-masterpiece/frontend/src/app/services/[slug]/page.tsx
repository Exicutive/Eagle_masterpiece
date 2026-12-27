import type { Metadata } from "next";
import { ContentUnavailable } from "@/components/ui/content-unavailable";

export const metadata: Metadata = { title: "Service" };
export const instant = false;
export default async function ServiceDetailPage({ params }: PageProps<"/services/[slug]">) { await params; return <ContentUnavailable backHref="/services" backLabel="Back to services" contentLabel="Service" />; }
