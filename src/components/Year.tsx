"use client";

import { useEffect, useState } from "react";

/** The current year, refreshed in the browser so a statically built page never shows a stale ©. */
export function Year() {
  const [y, setY] = useState(() => new Date().getFullYear());
  useEffect(() => setY(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{y}</span>;
}
