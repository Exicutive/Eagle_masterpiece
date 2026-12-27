import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/status-states";

type ContentUnavailableProps = {
  backHref: string;
  backLabel: string;
  contentLabel: string;
};

export function ContentUnavailable({ backHref, backLabel, contentLabel }: ContentUnavailableProps) {
  return (
    <Container className="py-16 sm:py-24 lg:py-32">
      <EmptyState
        message={`This ${contentLabel.toLowerCase()} is not available for publication yet.`}
        title={`${contentLabel} to be confirmed`}
      />
      <Link className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold" href={backHref}>
        <ArrowLeft aria-hidden="true" size={16} /> {backLabel}
      </Link>
    </Container>
  );
}
