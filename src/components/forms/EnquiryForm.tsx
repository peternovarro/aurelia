"use client";

import { useState } from "react";
import { Field, TextInput, TextArea, Select, isEmail } from "./fields";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/adapters/analytics";
import { site } from "@/content/site";

type Status = "idle" | "submitting" | "done";

/** Private-dining enquiry. Demonstration only: a live installation would
 * post to an email adapter (see lib/adapters). */
export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (values.website) return; // honeypot

    const next: Record<string, string> = {};
    if (!values.name?.trim()) next.name = "Please tell us your name.";
    if (!isEmail(values.email ?? "")) next.email = "Enter a valid email address.";
    if (!values.occasion?.trim()) next.occasion = "A line about the occasion helps us prepare.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("submitting");
    track({ name: "private_dining_enquiry" });
    await new Promise((r) => setTimeout(r, 800));
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="border border-brass/30 bg-obsidian p-8" role="status">
        <p className="eyebrow mb-4">Demonstration — no enquiry has been sent</p>
        <h3 className="display text-2xl text-ivory">Thank you.</h3>
        <p className="measure mt-3 text-sm leading-relaxed text-stone">
          In a live installation our events team would reply within one working day. Until
          an email adapter is connected, please write to {site.email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="pd-website">Leave this field empty</label>
        <input id="pd-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name}>
          <TextInput name="name" autoComplete="name" error={errors.name} />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <TextInput name="email" type="email" autoComplete="email" error={errors.email} />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Preferred date" name="date" optional>
          <TextInput name="date" type="date" />
        </Field>
        <Field label="Guests" name="guests">
          <Select name="guests" defaultValue="10">
            {[6, 8, 10, 12, 14, 20, 34].map((n) => (
              <option key={n} value={n}>
                {n === 34 ? "Whole restaurant (up to 34)" : `Up to ${n}`}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="The occasion" name="occasion" error={errors.occasion}>
        <TextArea
          name="occasion"
          error={errors.occasion}
          placeholder="Tell us a little about the evening you have in mind."
        />
      </Field>

      <Button type="submit" variant="outline" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending…" : "Send Enquiry"}
      </Button>
    </form>
  );
}
