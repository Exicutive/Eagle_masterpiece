import { ApiError, apiFetch } from "@/lib/api";
import type { ContactEnquiry } from "@/types/content";

export class ContactEnquiryError extends Error {}

export async function submitContactEnquiry(enquiry: ContactEnquiry): Promise<void> {
  try {
    await apiFetch<{ detail: string }>("/contact/enquiries/", { body: JSON.stringify(enquiry), headers: { "Content-Type": "application/json" }, method: "POST", timeoutMs: 10000 });
  } catch (error) {
    if (error instanceof ApiError) throw new ContactEnquiryError("We could not send your enquiry at this time. Please try again later.");
    throw error;
  }
}
