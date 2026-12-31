const QUEUE_KEY = 'aurelion_offline_orders';
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export interface OfflineOrder {
  idempotencyKey: string;
  propertyId: string;
  propertyTitle: string;
  bookingAmount: number;
  currency: string;
  buyerName: string;
  status: 'QUEUED_OFFLINE' | 'SYNCED';
  createdAt: string;
}

export function getOfflineOrders(): OfflineOrder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    return raw ? (JSON.parse(raw) as OfflineOrder[]) : [];
  } catch {
    return [];
  }
}

function saveOfflineOrders(orders: OfflineOrder[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(QUEUE_KEY, JSON.stringify(orders));
}

export async function placeOrderOfflineSafe(input: {
  propertyId: string;
  propertyTitle: string;
  bookingAmount: number;
  currency: string;
  buyerName?: string;
}): Promise<{ synced: boolean; order: OfflineOrder }> {
  const order: OfflineOrder = {
    idempotencyKey: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    propertyId: input.propertyId,
    propertyTitle: input.propertyTitle,
    bookingAmount: input.bookingAmount,
    currency: input.currency,
    buyerName: input.buyerName || 'Autonomous AI Buyer',
    status: 'QUEUED_OFFLINE',
    createdAt: new Date().toISOString(),
  };

  try {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      throw new Error('Browser offline');
    }
    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Idempotency-Key': order.idempotencyKey,
      },
      body: JSON.stringify({
        property_id: order.propertyId,
        booking_amount: order.bookingAmount,
        currency: order.currency,
      }),
    });
    if (res.ok) {
      order.status = 'SYNCED';
      const existing = getOfflineOrders();
      saveOfflineOrders([order, ...existing]);
      return { synced: true, order };
    }
  } catch {
    // Offline or API unreachable — store locally for auto-sync
  }

  const existing = getOfflineOrders();
  saveOfflineOrders([order, ...existing]);
  return { synced: false, order };
}

export async function syncOfflineOrders(): Promise<number> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) return 0;
  const orders = getOfflineOrders();
  let syncedCount = 0;

  const updated = await Promise.all(
    orders.map(async (ord) => {
      if (ord.status === 'SYNCED') return ord;
      try {
        const res = await fetch(`${API_BASE}/bookings`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Idempotency-Key': ord.idempotencyKey,
          },
          body: JSON.stringify({
            property_id: ord.propertyId,
            booking_amount: ord.bookingAmount,
            currency: ord.currency,
          }),
        });
        if (res.ok || res.status === 409) {
          syncedCount += 1;
          return { ...ord, status: 'SYNCED' as const };
        }
      } catch {
        // still offline
      }
      return ord;
    })
  );

  saveOfflineOrders(updated);
  return syncedCount;
}
