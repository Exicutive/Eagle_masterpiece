import { AlertCircle, Inbox, LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

type StateProps = {
  className?: string;
  message?: string;
  title?: string;
};

const wrapperClassName =
  "flex min-h-40 flex-col items-center justify-center border border-brand-light-grey bg-brand-off-white px-6 py-10 text-center";

export function LoadingState({ className, message = "Loading…" }: StateProps) {
  return (
    <div aria-live="polite" className={cn(wrapperClassName, className)} role="status">
      <LoaderCircle aria-hidden="true" className="animate-spin text-brand-gold" size={26} />
      <p className="mt-3 text-sm text-brand-body">{message}</p>
    </div>
  );
}

export function ErrorState({
  className,
  title = "Something went wrong",
  message = "Please try again shortly.",
}: StateProps) {
  return (
    <div className={cn(wrapperClassName, className)} role="alert">
      <AlertCircle aria-hidden="true" className="text-brand-gold" size={26} />
      <h2 className="mt-3 font-display text-2xl text-brand-dark">{title}</h2>
      <p className="mt-2 text-sm text-brand-body">{message}</p>
    </div>
  );
}

export function EmptyState({
  className,
  title = "Nothing to show yet",
  message = "Please check back soon.",
}: StateProps) {
  return (
    <div className={cn(wrapperClassName, className)}>
      <Inbox aria-hidden="true" className="text-brand-gold" size={26} />
      <h2 className="mt-3 font-display text-2xl text-brand-dark">{title}</h2>
      <p className="mt-2 text-sm text-brand-body">{message}</p>
    </div>
  );
}
