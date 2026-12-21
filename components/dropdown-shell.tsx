"use client";

import { useState, type ReactNode } from "react";

/**
 * Wrapper for a CSS-only hover/focus dropdown. Clicking any link (or any element
 * marked `data-dropdown-close`) inside closes
 * the panel: client-side navigation keeps the pointer over the menu and focus on
 * the clicked link, which would otherwise leave the panel open over the new page.
 * The panel reopens once the pointer leaves and comes back.
 */
export function DropdownShell({ children }: { children: ReactNode }) {
  const [closed, setClosed] = useState(false);

  return (
    <div
      className="group relative"
      data-closed={closed || undefined}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a, [data-dropdown-close]")) {
          setClosed(true);
          (document.activeElement as HTMLElement | null)?.blur();
        }
      }}
      onMouseLeave={() => setClosed(false)}
    >
      {children}
    </div>
  );
}
