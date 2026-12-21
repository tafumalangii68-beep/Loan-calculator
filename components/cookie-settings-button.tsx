"use client";

import type { ReactNode } from "react";
import { openCookieSettings } from "@/lib/consent";

export function CookieSettingsButton({
  className,
  label = "Cookie settings",
  icon,
}: {
  className?: string;
  label?: string;
  /** Optional element shown before the label, e.g. the footer's chevron */
  icon?: ReactNode;
}) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {icon}
      {label}
    </button>
  );
}
