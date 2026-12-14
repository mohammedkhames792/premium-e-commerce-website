import { useEffect } from "react";
import { useOrdersStore } from "@/stores/ordersStore";

/** Periodically advances simulated order statuses. */
export function useOrderSimulator(intervalMs = 8000): void {
  const tick = useOrdersStore((s) => s.tick);
  useEffect(() => {
    tick();
    const id = window.setInterval(tick, intervalMs);
    return () => window.clearInterval(id);
  }, [tick, intervalMs]);
}
