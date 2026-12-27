import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

import { cn } from "@/lib/utils";

type FieldFrameProps = {
  children: ReactNode;
  description?: string;
  error?: string;
  id: string;
  label: string;
  required?: boolean;
};

function FieldFrame({
  children,
  description,
  error,
  id,
  label,
  required,
}: FieldFrameProps) {
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-brand-dark" htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true" className="ml-1 text-brand-gold">*</span> : null}
      </label>
      {children}
      {description ? (
        <p className="text-sm text-brand-body" id={descriptionId}>{description}</p>
      ) : null}
      {error ? (
        <p className="text-sm text-red-700" id={errorId} role="alert">{error}</p>
      ) : null}
    </div>
  );
}

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  description?: string;
  error?: string;
  label: string;
};

export function TextField({
  className,
  description,
  error,
  id,
  label,
  required,
  ...props
}: TextFieldProps) {
  const fieldId = id ?? props.name;

  if (!fieldId) {
    throw new Error("TextField requires an id or name.");
  }

  return (
    <FieldFrame description={description} error={error} id={fieldId} label={label} required={required}>
      <input
        aria-describedby={[description ? `${fieldId}-description` : undefined, error ? `${fieldId}-error` : undefined].filter(Boolean).join(" ") || undefined}
        aria-invalid={Boolean(error)}
        className={cn(
          "min-h-11 w-full rounded-sm border border-brand-light-grey bg-white px-3 py-2.5 text-brand-dark outline-none transition placeholder:text-slate-400 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold",
          error && "border-red-700 focus:border-red-700 focus:ring-red-700",
          className,
        )}
        id={fieldId}
        required={required}
        {...props}
      />
    </FieldFrame>
  );
}

type TextAreaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  description?: string;
  error?: string;
  label: string;
};

export function TextAreaField({
  className,
  description,
  error,
  id,
  label,
  required,
  ...props
}: TextAreaFieldProps) {
  const fieldId = id ?? props.name;

  if (!fieldId) {
    throw new Error("TextAreaField requires an id or name.");
  }

  return (
    <FieldFrame description={description} error={error} id={fieldId} label={label} required={required}>
      <textarea
        aria-describedby={[description ? `${fieldId}-description` : undefined, error ? `${fieldId}-error` : undefined].filter(Boolean).join(" ") || undefined}
        aria-invalid={Boolean(error)}
        className={cn(
          "min-h-28 w-full resize-y rounded-sm border border-brand-light-grey bg-white px-3 py-2.5 text-brand-dark outline-none transition placeholder:text-slate-400 focus:border-brand-gold focus:ring-1 focus:ring-brand-gold",
          error && "border-red-700 focus:border-red-700 focus:ring-red-700",
          className,
        )}
        id={fieldId}
        required={required}
        {...props}
      />
    </FieldFrame>
  );
}

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  description?: string;
  error?: string;
  label: string;
  options: Array<{ label: string; value: string }>;
};

export function SelectField({
  className,
  description,
  error,
  id,
  label,
  options,
  required,
  ...props
}: SelectFieldProps) {
  const fieldId = id ?? props.name;

  if (!fieldId) {
    throw new Error("SelectField requires an id or name.");
  }

  return (
    <FieldFrame description={description} error={error} id={fieldId} label={label} required={required}>
      <select
        aria-describedby={[description ? `${fieldId}-description` : undefined, error ? `${fieldId}-error` : undefined].filter(Boolean).join(" ") || undefined}
        aria-invalid={Boolean(error)}
        className={cn(
          "min-h-11 w-full rounded-sm border border-brand-light-grey bg-white px-3 py-2.5 text-brand-dark outline-none transition focus:border-brand-gold focus:ring-1 focus:ring-brand-gold",
          error && "border-red-700 focus:border-red-700 focus:ring-red-700",
          className,
        )}
        id={fieldId}
        required={required}
        {...props}
      >
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </FieldFrame>
  );
}
