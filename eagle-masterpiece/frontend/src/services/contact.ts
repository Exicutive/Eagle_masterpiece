import { apiBaseUrl } from "@/lib/api";
import type { ContactEnquiry } from "@/types/content";

export class ContactEnquiryError extends Error {}

export async function submitContactEnquiry(enquiry: ContactEnquiry): Promise<void> {
  const response = await fetch(`${apiBaseUrl}/contact/enquiries/`, {
    body: JSON.stringify(enquiry),
    headers: { "Content-Type": "application/json" },
    method: "POST",
  });

  if (!response.ok) {
    throw new ContactEnquiryError("We could not send your enquiry at this time. Please try again later.");
  }
}
