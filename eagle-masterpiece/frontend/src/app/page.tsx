import type { Metadata } from "next";

import { Homepage } from "@/components/sections/homepage";

export const metadata: Metadata = {
  description:
    "Eagle Masterpiece Limited is a consulting, business and social enterprise organisation associated with Lagos, Nigeria.",
};
export const instant = false;

export default function Home() {
  return <Homepage />;
}
