"use client";
import { useEffect, useState } from "react";
import { getStoreStatus, type StoreStatus } from "@/lib/storeHours";

/** Live Open/Closed status in Africa/Accra time. Null until mounted (avoids hydration mismatch). */
export function useStoreStatus(): StoreStatus | null {
  const [status, setStatus] = useState<StoreStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getStoreStatus());
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}
