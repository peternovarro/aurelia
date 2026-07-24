/**
 * Reservation adapter boundary. Swap DemoReservationAdapter for a real
 * provider (OpenTable, SevenRooms, ResDiary…) by implementing
 * ReservationProvider and changing the export at the bottom.
 */

export type ReservationRequest = {
  date: string; // ISO date
  time: string; // HH:mm
  partySize: number;
  name: string;
  email: string;
  phone?: string;
  dietary?: string;
  requests?: string;
};

export type ReservationResult =
  | { status: "demo-confirmed"; reference: string }
  | { status: "confirmed"; reference: string }
  | { status: "error"; message: string };

export interface ReservationProvider {
  readonly isDemo: boolean;
  submit(request: ReservationRequest): Promise<ReservationResult>;
}

/** Demonstration adapter — no real booking is made. */
export const demoReservationAdapter: ReservationProvider = {
  isDemo: true,
  async submit(request) {
    // Simulate network latency so loading states are honest.
    await new Promise((r) => setTimeout(r, 900));
    if (!request.name || !request.email) {
      return { status: "error", message: "Name and email are required." };
    }
    const reference = `AUR-${request.date.replaceAll("-", "").slice(2)}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;
    return { status: "demo-confirmed", reference };
  },
};

export const reservationProvider: ReservationProvider = demoReservationAdapter;
