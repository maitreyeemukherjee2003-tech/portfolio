"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { enquiryTopics } from "@/content/contact";
import { site } from "@/content/site";
import { createEnquiryHref } from "@/lib/enquiry";
import { FormField } from "./form-field";

function openEmailApp(event: React.SubmitEvent<HTMLFormElement>) {
  event.preventDefault();
  window.location.href = createEnquiryHref(new FormData(event.currentTarget));
}

/** Collects enquiry details, then hands them to the visitor's email app. */
export function ContactForm() {
  return (
    <form onSubmit={openEmailApp} className="space-y-6">
      <FormField id="name" label="Name">
        <Input id="name" name="name" autoComplete="name" required />
      </FormField>
      <FormField id="email" label="Email">
        <Input id="email" name="email" type="email" autoComplete="email" required />
      </FormField>
      <FormField id="business" label="Business / brand name">
        <Input id="business" name="business" autoComplete="organization" />
      </FormField>
      <FormField id="topic" label="What do you need help with?">
        <NativeSelect id="topic" name="topic" defaultValue="" required>
          <option value="" disabled>
            Select…
          </option>
          {enquiryTopics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </NativeSelect>
      </FormField>
      <Button size="lg">Continue in email</Button>
      <p className="text-sm text-muted-foreground">
        This opens your email app with your details filled in. You can also write to{" "}
        <a href={`mailto:${site.email}`} className="text-primary underline underline-offset-4">
          {site.email}
        </a>
        .
      </p>
    </form>
  );
}
