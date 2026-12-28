import type { ContactEnquiry } from "@/types/content";

export class ContactEnquiryError extends Error {}

export async function submitContactEnquiry(enquiry: ContactEnquiry): Promise<void> {
  const recipient = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  if (!recipient) {
    throw new ContactEnquiryError("Contact email is not configured.");
  }

  const subject = `[${enquiry.enquiry_type}] ${enquiry.subject}`;
  const body = [
    `Name: ${enquiry.full_name}`,
    `Email: ${enquiry.email}`,
    enquiry.phone ? `Phone: ${enquiry.phone}` : null,
    enquiry.organisation ? `Organisation: ${enquiry.organisation}` : null,
    "",
    enquiry.message,
  ].filter((line) => line !== null).join("\n");

  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
