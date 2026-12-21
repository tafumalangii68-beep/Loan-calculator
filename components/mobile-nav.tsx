"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import type { NavLink } from "@/lib/site-config";

export function MobileNav({
  links,
  calculators,
  blogPosts = [],
}: {
  links: NavLink[];
  /** Links shown under the "Calculators" toggle */
  calculators: NavLink[];
  blogPosts?: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const [calculatorsOpen, setCalculatorsOpen] = useState(false);
  const close = () => {
    setOpen(false);
    setCalculatorsOpen(false);
  };

  return (
    <div className="lg:hidden" onKeyDown={(e) => e.key === "Escape" && close()}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => (open ? close() : setOpen(true))}
        className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-b border-line bg-paper shadow-sm"
        >
          <ul className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
            {links.filter((link) => link.href !== "/contact").map((link) => (
              <li key={link.href}>
                {link.href === "/calculators" ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={calculatorsOpen}
                      aria-controls="mobile-calculators"
                      onClick={() => setCalculatorsOpen((v) => !v)}
                      className="flex w-full items-center justify-between rounded-md px-2 py-3 text-left text-ink hover:bg-beige"
                    >
                      {link.mobileLabel ?? link.label}
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 text-muted transition-transform ${calculatorsOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {calculatorsOpen && (
                      <ul id="mobile-calculators" className="mb-1 ml-3 border-l border-line pl-2">
                        {calculators.map((calc) => (
                          <li key={calc.href}>
                            <Link
                              href={calc.href}
                              onClick={close}
                              className="block rounded-md px-2 py-2 text-sm text-muted hover:bg-beige hover:text-ink"
                            >
                              {calc.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link href={link.href} onClick={close} className="block rounded-md px-2 py-3 text-ink hover:bg-beige">
                    {link.mobileLabel ?? link.label}
                  </Link>
                )}
                {link.href === "/blog" && blogPosts.length > 0 && (
                  <ul className="mb-1 ml-3 border-l border-line pl-2">
                    {blogPosts.map((post) => (
                      <li key={post.href}>
                        <Link
                          href={post.href}
                          onClick={close}
                          className="block rounded-md px-2 py-2 text-sm text-muted hover:bg-beige hover:text-ink"
                        >
                          {post.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            {/* Contact is shown as this button rather than as a plain link in the list. */}
            <li className="px-2 pt-2 pb-3">
              <Link href="/contact" onClick={close} className="btn-primary w-full rounded-full">
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
