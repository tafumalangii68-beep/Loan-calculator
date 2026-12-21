"use client";

import { useCallback, useState } from "react";
import { ChevronDown, UserRound } from "lucide-react";
import type { Author } from "@/data/authors";
import { AuthorDialog, AuthorPortrait } from "./author-profile";
import { DropdownShell } from "./dropdown-shell";
import { navIconClass, navLinkClass } from "./nav-styles";

/**
 * "Author" item for the desktop header. Hovering (or focusing) it shows a short
 * author box; clicking the item or "View full profile" opens the full profile.
 */
export function AuthorMenu({ author, label }: { author: Author; label: string }) {
  const [open, setOpen] = useState(false);
  const onClose = useCallback(() => setOpen(false), []);

  return (
    <>
      <DropdownShell>
        <button
          type="button"
          aria-haspopup="dialog"
          data-dropdown-close
          onClick={() => setOpen(true)}
          className={navLinkClass}
        >
          <UserRound aria-hidden="true" className={navIconClass} strokeWidth={2} />
          {label}
          <ChevronDown
            aria-hidden="true"
            className="size-4 transition-transform duration-300 ease-out group-hover:rotate-180 group-focus-within:rotate-180 group-data-closed:rotate-0!"
          />
        </button>
        {/* Right-aligned: Author is the last menu item, so a centred box would run off the screen. */}
        <div className="invisible absolute top-full right-0 z-40 w-[22rem] pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 group-data-closed:invisible! group-data-closed:opacity-0!">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lg">
            <div className="flex items-center gap-3 bg-accent-soft p-4">
              <AuthorPortrait author={author} size="sm" />
              <div className="min-w-0">
                <p className="font-serif text-xl font-semibold text-ink">{author.name}</p>
                <p className="mt-1 inline-flex rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-on-accent">
                  {author.role}
                </p>
              </div>
            </div>
            <div className="p-4">
              <p className="line-clamp-4 text-sm leading-relaxed text-muted">{author.about[0]}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Expertise">
                {author.expertise.map(({ label: topic }) => (
                  <li key={topic} className="rounded-full border border-accent/15 bg-accent-soft/70 px-2.5 py-1 text-xs font-medium text-ink">
                    {topic}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                data-dropdown-close
                onClick={() => setOpen(true)}
                className="btn-primary mt-4 w-full gap-2 rounded-full"
              >
                <UserRound aria-hidden="true" className="size-4" />
                View full profile
              </button>
            </div>
          </div>
        </div>
      </DropdownShell>
      <AuthorDialog author={author} open={open} onClose={onClose} />
    </>
  );
}
