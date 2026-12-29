import { PageHeading } from "@/components/atoms/page-heading";
import { SectionLabel } from "@/components/atoms/section-label";
import { ActionButton } from "@/components/molecules/action-button";
import { ContactForm } from "@/components/molecules/contact-form";
import { contactIntro } from "@/content/contact";

/** Contact page: invitation on the left, form on the right. */
export function EnquirySection() {
  return (
    <section className="grid border lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-16 p-6 lg:p-8">
        <div>
          <SectionLabel>{contactIntro.label}</SectionLabel>
          <PageHeading>{contactIntro.heading}</PageHeading>
          <p className="mt-8 max-w-lg">{contactIntro.description}</p>
        </div>
        <div className="space-y-4">
          <ActionButton action={contactIntro.action} variant="outline" />
          <p className="text-sm text-muted-foreground">{contactIntro.note}</p>
        </div>
      </div>
      <div className="border-t p-6 lg:border-t-0 lg:border-l lg:p-8">
        <ContactForm />
      </div>
    </section>
  );
}
