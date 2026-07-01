"use client";

import { useEffect, useState } from "react";

// Assembled at runtime to keep the literal string out of the markup,
// so scrapers / CDN email-obfuscators can't rewrite the mailto link.
export function useEmail() {
  const [addr, setAddr] = useState<string>("makagonova.ann [at] gmail.com");
  const [href, setHref] = useState<string>("#");

  useEffect(() => {
    const u = "makagonova.ann";
    const d = "gmail.com";
    const a = u + "@" + d;
    setAddr(a);
    setHref("mailto:" + a);
  }, []);

  return { addr, href };
}
