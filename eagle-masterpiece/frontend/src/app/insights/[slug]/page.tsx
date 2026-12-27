import type { Metadata } from "next";
import { ContentUnavailable } from "@/components/ui/content-unavailable";

export const metadata: Metadata = { title: "Insight" };
export const instant = false;
export default async function InsightDetailPage({ params }: PageProps<"/insights/[slug]">) { await params; return <ContentUnavailable backHref="/insights" backLabel="Back to insights" contentLabel="Insight" />; }
