"use client";

import { useState } from "react";
import { giftsPage } from "@/content/pages";
import { paymentProvider } from "@/lib/adapters/payments";
import { track } from "@/lib/adapters/analytics";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

type Status = { state: "idle" } | { state: "busy"; id: string } | { state: "demo"; summary: string };

/** Gift selection with a purchase flow prepared for Stripe.
 * Demonstration mode is labelled and takes no payment. */
export function GiftPurchase() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [delivery, setDelivery] = useState<"email" | "post">("email");

  async function choose(productId: string) {
    setStatus({ state: "busy", id: productId });
    track({ name: "gift_checkout_started", productId });
    const result = await paymentProvider.createCheckout({ productId, delivery });
    if (result.status === "redirect") {
      window.location.assign(result.url);
      return;
    }
    if (result.status === "demo") setStatus({ state: "demo", summary: result.summary });
    else setStatus({ state: "idle" });
  }

  return (
    <div>
      <fieldset className="mb-10">
        <legend className="eyebrow mb-4">Delivery</legend>
        <div className="flex gap-3">
          {(
            [
              ["email", "By email, within the hour"],
              ["post", "Letterpressed wallet, by post"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`cursor-pointer border px-5 py-3 text-sm transition-colors ${
                delivery === value
                  ? "border-brass text-ivory"
                  : "border-ivory/15 text-stone hover:border-ivory/30"
              }`}
            >
              <input
                type="radio"
                name="delivery"
                value={value}
                checked={delivery === value}
                onChange={() => setDelivery(value)}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-px bg-ivory/10 md:grid-cols-3" data-reveal-group="">
        {giftsPage.experiences.map((gift) => (
          <Reveal key={gift.name} className="flex flex-col bg-obsidian p-8">
            <p className="eyebrow">{gift.price}</p>
            <h3 className="display mt-3 text-2xl text-ivory">{gift.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">{gift.description}</p>
            <Button
              variant="outline"
              className="mt-8 w-full"
              disabled={status.state === "busy"}
              onClick={() => choose(gift.name)}
            >
              {status.state === "busy" && status.id === gift.name ? "Preparing…" : "Select"}
            </Button>
          </Reveal>
        ))}
      </div>

      {status.state === "demo" && (
        <div role="status" className="mt-8 border border-brass/30 bg-charcoal p-6">
          <p className="eyebrow mb-3">Demonstration checkout</p>
          <p className="measure text-sm leading-relaxed text-stone">{status.summary}</p>
        </div>
      )}

      <p className="measure mt-10 text-xs leading-relaxed text-stone/70">{giftsPage.fulfilment}</p>
    </div>
  );
}
