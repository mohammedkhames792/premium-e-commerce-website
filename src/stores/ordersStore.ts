import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ORDER_FLOW, STORAGE_KEYS } from "@/constants";
import { persistStorage } from "@/lib/storage";
import type { Order, OrderStatus } from "@/types";

interface OrdersState {
  orders: Order[];
  addOrder: (order: Order) => void;
  cancelOrder: (id: string) => void;
  advanceOrder: (id: string) => void;
  /** Simulates fulfilment progress based on time elapsed since the order was placed. */
  tick: () => void;
  clear: () => void;
}

// seconds after placement at which each status is reached (demo-friendly timings)
const STATUS_THRESHOLDS: [number, OrderStatus][] = [
  [180, "delivered"],
  [90, "shipped"],
  [30, "confirmed"],
];

const statusForAge = (seconds: number): OrderStatus =>
  STATUS_THRESHOLDS.find(([limit]) => seconds >= limit)?.[1] ?? "processing";

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      cancelOrder: (id) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === id && (o.status === "processing" || o.status === "confirmed")
              ? { ...o, status: "cancelled" }
              : o,
          ),
        })),
      advanceOrder: (id) =>
        set((s) => ({
          orders: s.orders.map((o) => {
            if (o.id !== id) return o;
            const idx = ORDER_FLOW.indexOf(o.status);
            return idx >= 0 && idx < ORDER_FLOW.length - 1 ? { ...o, status: ORDER_FLOW[idx + 1] } : o;
          }),
        })),
      tick: () =>
        set((s) => {
          let changed = false;
          const orders = s.orders.map((o) => {
            if (o.status === "cancelled" || o.status === "delivered") return o;
            const age = (Date.now() - new Date(o.createdAt).getTime()) / 1000;
            const target = statusForAge(age);
            if (ORDER_FLOW.indexOf(target) > ORDER_FLOW.indexOf(o.status)) {
              changed = true;
              return { ...o, status: target };
            }
            return o;
          });
          return changed ? { orders } : s;
        }),
      clear: () => set({ orders: [] }),
    }),
    { name: STORAGE_KEYS.orders, version: 1, storage: persistStorage },
  ),
);
