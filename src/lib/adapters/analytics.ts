/**
 * Analytics boundary. No tracking ships by default, so no cookie banner is
 * required. To enable a provider (Plausible, GA4, Vercel Analytics),
 * implement track() and add consent UI before loading any script that
 * sets cookies — see components/consent/README in the docs.
 */

export type AnalyticsEvent =
  | { name: "reserve_submitted"; partySize: number }
  | { name: "gift_checkout_started"; productId: string }
  | { name: "private_dining_enquiry" }
  | { name: "concierge_opened" };

export function track(event: AnalyticsEvent): void {
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", event.name, event);
  }
  // Intentionally a no-op in production until a provider is configured.
}
