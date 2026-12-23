"use client";

import { useEffect, useState } from "react";

// Static pages bake in the build-time year; refresh it in the browser so it
// stays current between deploys.
export default function CurrentYear() {
  const [year, setYear] = useState(() => new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <span suppressHydrationWarning>{year}</span>;
}
