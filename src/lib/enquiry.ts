import { site } from "@/content/site";

/** Turns the submitted contact form into a pre-filled email link. */
export function createEnquiryHref(form: FormData) {
  const field = (name: string) => String(form.get(name) ?? "").trim();
  const subject = `Enquiry: ${field("topic")}`;
  const body = [
    `Name: ${field("name")}`,
    `Email: ${field("email")}`,
    `Business / brand: ${field("business")}`,
    `What I need help with: ${field("topic")}`,
  ].join("\r\n");

  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
