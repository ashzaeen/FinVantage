"use client";

import { useEffect } from "react";

/** Registers `/sw.js` in production so Chrome offers to install the app. Skipped in dev. */
export function RegisterServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}
