"use client";

import { useState } from "react";
import { reservationProvider } from "@/lib/adapters/reservations";
import { site } from "@/content/site";
import { track } from "@/lib/adapters/analytics";
import { Field, TextInput, TextArea, Select, isEmail } from "./fields";
import { Button } from "@/components/ui/Button";

const times = [
  "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00",
];

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "done"; reference: string; demo: boolean }
  | { state: "failed"; message: string };

export function ReservationForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const today = new Date().toISOString().split("T")[0];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const values = Object.fromEntries(form) as Record<string, string>;

    // Honeypot: silently accept without submitting anything.
    if (values.website) return;

    const next: Record<string, string> = {};
    if (!values.date) next.date = "Choose a date for your visit.";
    else if (values.date < today) next.date = "Please choose a date in the future.";
    if (!values.time) next.time = "Choose a time.";
    if (!values.name?.trim()) next.name = "Please tell us your name.";
    if (!isEmail(values.email ?? "")) next.email = "Enter a valid email so we can confirm your table.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus({ state: "submitting" });
    track({ name: "reserve_submitted", partySize: Number(values.partySize) });
    const result = await reservationProvider.submit({
      date: values.date,
      time: values.time,
      partySize: Number(values.partySize),
      name: values.name,
      email: values.email,
      phone: values.phone,
      dietary: values.dietary,
      requests: values.requests,
    });
    if (result.status === "error") {
      setStatus({ state: "failed", message: result.message });
    } else {
      setStatus({
        state: "done",
        reference: result.reference,
        demo: result.status === "demo-confirmed",
      });
    }
  }

  if (status.state === "done") {
    return (
      <div className="border border-brass/30 bg-charcoal p-8 sm:p-10" role="status">
        {status.demo && (
          <p className="eyebrow mb-4">Demonstration — no table has been booked</p>
        )}
        <h2 className="display text-3xl text-ivory">Request received.</h2>
        <p className="measure mt-4 text-sm leading-relaxed text-stone">
          Reference <span className="text-brass">{status.reference}</span>. In a live
          installation we would now confirm by email within the hour. This site runs a
          demonstration adapter — connect a booking provider in{" "}
          <code className="text-ivory/80">lib/adapters/reservations.ts</code> to take real
          reservations, or call {site.phone}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {/* Honeypot for unsophisticated spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Date" name="date" error={errors.date}>
          <TextInput name="date" type="date" min={today} error={errors.date} />
        </Field>
        <Field label="Time" name="time" error={errors.time}>
          <Select name="time" defaultValue="19:00" error={errors.time}>
            {times.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Guests" name="partySize">
          <Select name="partySize" defaultValue="2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name}>
          <TextInput name="name" autoComplete="name" error={errors.name} />
        </Field>
        <Field label="Email" name="email" error={errors.email}>
          <TextInput name="email" type="email" autoComplete="email" error={errors.email} />
        </Field>
      </div>

      <Field label="Phone" name="phone" optional>
        <TextInput name="phone" type="tel" autoComplete="tel" />
      </Field>

      <Field label="Dietary requirements" name="dietary" optional>
        <TextInput
          name="dietary"
          placeholder="Allergies, intolerances, preferences"
        />
      </Field>

      <Field label="Special requests" name="requests" optional>
        <TextArea name="requests" placeholder="Anniversaries, timings, seating…" />
      </Field>

      <p className="measure text-xs leading-relaxed text-stone/70">{site.cancellationPolicy}</p>
      <p className="measure text-xs leading-relaxed text-stone/70">
        We use these details only to manage your reservation. See our{" "}
        <a href="/legal/privacy" className="underline hover:text-brass">
          privacy notice
        </a>
        .
      </p>

      {status.state === "failed" && (
        <p role="alert" className="text-sm text-red-300">
          {status.message}
        </p>
      )}

      <Button type="submit" disabled={status.state === "submitting"}>
        {status.state === "submitting" ? "Sending…" : "Request a Table"}
      </Button>
    </form>
  );
}
