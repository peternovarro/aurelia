/**
 * Payment adapter boundary for gift purchases. Stripe is the intended
 * integration: implement createCheckout with a server route that calls
 * stripe.checkout.sessions.create and returns the session URL.
 * No payment is processed in demonstration mode.
 */

export type GiftOrder = {
  productId: string;
  amount?: number; // pence, for monetary cards
  recipientEmail?: string;
  message?: string;
  delivery: "email" | "post";
};

export type CheckoutResult =
  | { status: "demo"; summary: string }
  | { status: "redirect"; url: string }
  | { status: "error"; message: string };

export interface PaymentProvider {
  readonly isDemo: boolean;
  createCheckout(order: GiftOrder): Promise<CheckoutResult>;
}

export const demoPaymentAdapter: PaymentProvider = {
  isDemo: true,
  async createCheckout(order) {
    await new Promise((r) => setTimeout(r, 700));
    return {
      status: "demo",
      summary: `Demonstration only — no payment was taken. Order recorded for “${order.productId}” (${order.delivery} delivery). Connect Stripe in lib/adapters/payments.ts to take real payments.`,
    };
  },
};

export const paymentProvider: PaymentProvider = demoPaymentAdapter;
