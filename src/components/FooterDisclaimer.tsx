"use client";

import { usePathname } from "next/navigation";
import { DISCLAIMER, DISCLAIMER_RESOURCES } from "@/lib/site";

/** The PDF's Resources page footer adds one sentence about general guidance. */
export default function FooterDisclaimer() {
  const path = usePathname();
  return <p>{path === "/resources" ? DISCLAIMER_RESOURCES : DISCLAIMER}</p>;
}
