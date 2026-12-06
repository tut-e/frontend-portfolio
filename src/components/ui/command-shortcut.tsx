"use client";

import { useEffect, useState } from "react";

export function CommandShortcut() {
  const [shortcut, setShortcut] = useState("Ctrl+K");

  useEffect(() => {
    const isMac =
      typeof navigator !== "undefined" &&
      /Mac|iPod|iPhone|iPad/.test(navigator.userAgent);

    if (isMac) {
      setShortcut("⌘K");
    }
  }, []);

  return (
    <kbd className="rounded border border-[var(--border)] bg-[var(--background)] px-1.5 py-0.5 font-mono text-[10px]">
      {shortcut}
    </kbd>
  );
}
