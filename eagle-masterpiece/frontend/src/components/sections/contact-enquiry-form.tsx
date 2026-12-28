"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { SelectField, TextAreaField, TextField } from "@/components/ui/form-fields";
import { submitContactEnquiry } from "@/services/contact";
import type { ContactEnquiry } from "@/types/content";

const enquirySchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  enquiryType: z.enum(["general", "partnership", "consultation", "training", "social_enterprise"]),
  fullName: z.string().trim().min(2, "Enter your full name.").max(120, "Name must be 120 characters or fewer."),
  message: z.string().trim().min(20, "Please provide at least 20 characters.").max(4000, "Message must be 4,000 characters or fewer."),
  organisation: z.string().trim().max(160, "Organisation must be 160 characters or fewer.").optional(),
  phone: z.string().trim().max(40, "Phone number must be 40 characters or fewer.").optional(),
  subject: z.string().trim().min(3, "Enter a subject.").max(200, "Subject must be 200 characters or fewer."),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

const enquiryOptions = [
  { label: "General enquiry", value: "general" },
  { label: "Partnership enquiry", value: "partnership" },
  { label: "Consultation enquiry", value: "consultation" },
  { label: "Professional training enquiry", value: "training" },
  { label: "Social enterprise enquiry", value: "social_enterprise" },
];

export function ContactEnquiryForm() {
  const [submitMessage, setSubmitMessage] = useState<string>();
  const [submitError, setSubmitError] = useState<string>();
  const { formState: { errors, isSubmitting }, handleSubmit, register, reset } = useForm<EnquiryFormValues>({
    defaultValues: { enquiryType: "general", fullName: "", email: "", phone: "", organisation: "", subject: "", message: "" },
    resolver: zodResolver(enquirySchema),
  });

  async function onSubmit(values: EnquiryFormValues) {
    setSubmitError(undefined);
    setSubmitMessage(undefined);
    try {
      await submitContactEnquiry({
        full_name: values.fullName,
        email: values.email,
        phone: values.phone,
        organisation: values.organisation,
        enquiry_type: values.enquiryType,
        subject: values.subject,
        message: values.message,
      } satisfies ContactEnquiry);
      reset();
      setSubmitMessage("Your email application should open with the enquiry details.");
    } catch {
      setSubmitError("We could not send your enquiry at this time. Please try again later.");
    }
  }

  return (
    <form className="space-y-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField error={errors.fullName?.message} label="Full name" required {...register("fullName")} />
        <TextField error={errors.email?.message} label="Email address" required type="email" {...register("email")} />
        <TextField error={errors.phone?.message} label="Phone number" type="tel" {...register("phone")} />
        <TextField error={errors.organisation?.message} label="Organisation" {...register("organisation")} />
      </div>
      <SelectField error={errors.enquiryType?.message} label="Enquiry type" options={enquiryOptions} required {...register("enquiryType")} />
      <TextField error={errors.subject?.message} label="Subject" required {...register("subject")} />
      <TextAreaField error={errors.message?.message} label="Message" required {...register("message")} />
      {submitMessage ? <p aria-live="polite" className="border-l-2 border-brand-gold bg-brand-off-white p-4 text-sm text-brand-dark" role="status">{submitMessage}</p> : null}
      {submitError ? <p className="border-l-2 border-red-700 bg-red-50 p-4 text-sm text-red-800" role="alert">{submitError}</p> : null}
      <Button disabled={isSubmitting} type="submit">{isSubmitting ? "Sending enquiry…" : <>Send enquiry <Send aria-hidden="true" size={16} /></>}</Button>
    </form>
  );
}
