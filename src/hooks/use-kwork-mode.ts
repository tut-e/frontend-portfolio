"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "portfolio_kwork_mode";

export function useKworkMode() {
  const [isKworkMode, setIsKworkMode] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const source = params.get("source");

    if (source === "kwork") {
      sessionStorage.setItem(STORAGE_KEY, "true");
      setIsKworkMode(true);
    } else if (source === "direct") {
      // Позволит при желании сбросить режим обратно через ?source=direct
      sessionStorage.removeItem(STORAGE_KEY);
      setIsKworkMode(false);
    } else if (sessionStorage.getItem(STORAGE_KEY) === "true") {
      setIsKworkMode(true);
    }
  }, []);

  return isKworkMode;
}
