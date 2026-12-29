import { EnquirySection } from "@/components/organisms/enquiry-section";
import { contactIntro } from "@/content/contact";
import { site } from "@/content/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  path: "/contact",
  title: `Contact | ${site.name}`,
  description: contactIntro.description,
});

export default function ContactPage() {
  return <EnquirySection />;
}
