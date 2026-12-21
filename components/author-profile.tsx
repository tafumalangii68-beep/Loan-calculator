"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  BookOpen,
  Calculator,
  House,
  Percent,
  Target,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Author } from "@/data/authors";

const EXPERTISE_ICONS: Record<Author["expertise"][number]["icon"], LucideIcon> =
  {
    calculator: Calculator,
    percent: Percent,
    house: House,
    book: BookOpen,
  };

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Circular portrait with a double ring (accent outside, white inside). Falls back to initials. */
export function AuthorPortrait({
  author,
  size,
}: {
  author: Author;
  size: "sm" | "lg";
}) {
  const box = size === "lg" ? "size-28 sm:size-36 md:size-40" : "size-14";
  return (
    <span
      className={`inline-flex shrink-0 rounded-full border-[3px] border-accent bg-surface p-1`}
    >
      <span
        className={`relative flex ${box} items-center justify-center overflow-hidden rounded-full bg-accent-soft`}
      >
        {author.portrait ? (
          <Image
            src={author.portrait}
            alt={`Portrait of ${author.name}`}
            fill
            sizes="160px"
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`font-serif font-semibold text-accent ${size === "lg" ? "text-4xl sm:text-5xl" : "text-lg"}`}
          >
            {initials(author.name)}
          </span>
        )}
      </span>
    </span>
  );
}

/** Small calculator-and-coins drawing for the bottom of the profile sidebar. */
function FinanceIllustration() {
  return (
    <svg
      viewBox="0 0 220 120"
      aria-hidden="true"
      className="mx-auto h-auto w-44 md:w-52"
    >
      <ellipse cx="110" cy="110" rx="96" ry="7" className="fill-accent/10" />
      {/* calculator */}
      <rect
        x="62"
        y="14"
        width="68"
        height="92"
        rx="10"
        className="fill-accent"
      />
      <rect
        x="71"
        y="24"
        width="50"
        height="20"
        rx="4"
        className="fill-surface"
      />
      <rect
        x="99"
        y="31"
        width="16"
        height="6"
        rx="2"
        className="fill-accent/40"
      />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={71 + col * 18}
            y={52 + row * 17}
            width="14"
            height="11"
            rx="3"
            className={row === 2 && col === 2 ? "fill-clay" : "fill-surface/80"}
          />
        )),
      )}
      {/* coins */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <ellipse
            cx="160"
            cy={100 - i * 9}
            rx="22"
            ry="7"
            className="fill-clay"
          />
          <ellipse
            cx="160"
            cy={97 - i * 9}
            rx="22"
            ry="7"
            className="fill-[#e2cc9c]"
          />
        </g>
      ))}
      <ellipse cx="160" cy="70" rx="12" ry="3.5" className="fill-clay/60" />
      <g>
        <ellipse cx="38" cy="101" rx="18" ry="6" className="fill-clay" />
        <ellipse cx="38" cy="98" rx="18" ry="6" className="fill-[#e2cc9c]" />
      </g>
      {/* sprig */}
      <path
        d="M196 106c0-18 6-30 14-38"
        className="fill-none stroke-sage"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M203 84c8-2 12-8 12-14-7 1-12 6-12 14Z" className="fill-sage" />
      <path
        d="M199 96c-8-1-13-6-14-12 7 0 12 5 14 12Z"
        className="fill-sage/70"
      />
    </svg>
  );
}

/**
 * Author profile card with a button that opens the full profile in a modal.
 * The modal is a native <dialog>: focus is trapped inside it and Escape closes
 * it; clicking the backdrop also closes it, and the page behind cannot scroll.
 */
export function AuthorProfile({ author }: { author: Author }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // The dialog is portalled to <body> so article styles on the page do not reach it;
  // portals need the DOM, so it renders after hydration.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const open = () => {
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  // Restore page scrolling however the dialog closes (button, Escape, backdrop)
  // and if the page navigates away while it is open.
  useEffect(() => {
    const dialog = dialogRef.current;
    const unlock = () => {
      document.documentElement.style.overflow = "";
    };
    dialog?.addEventListener("close", unlock);
    return () => {
      dialog?.removeEventListener("close", unlock);
      unlock();
    };
  }, [mounted]);

  const titleId = "author-profile-title";

  return (
    <>
      <div className="not-prose flex flex-col items-start gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center">
        <AuthorPortrait author={author} size="sm" />
        <div className="min-w-0 flex-1">
          <span className="block text-lg font-semibold text-ink">
            {author.name}
          </span>
          <span className="block text-sm text-muted">{author.role}</span>
        </div>
        <button
          type="button"
          onClick={open}
          className="btn-primary gap-2 rounded-full px-5"
        >
          <UserRound aria-hidden="true" className="size-4" />
          View author profile
        </button>
      </div>

      {mounted &&
        createPortal(
          <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onClick={(e) => {
              if (e.target === dialogRef.current) close(); // click on the backdrop
            }}
            className="author-dialog m-auto w-[min(100%-1.5rem,64rem)] max-w-none overflow-hidden rounded-3xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-[2px]"
          >
            <button
              type="button"
              onClick={close}
              className="absolute top-3 right-3 z-10 inline-flex size-10 items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent sm:top-5 sm:right-5"
            >
              <X aria-hidden="true" className="size-5" />
              <span className="sr-only">Close author profile</span>
            </button>

            {/* One scroll area for the whole modal on small screens; the close button stays put. */}
            <div className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain md:max-h-[min(calc(100dvh-3rem),44rem)]">
              <div className="grid md:grid-cols-[32%_68%]">
                {/* Sidebar */}
                <aside className="flex flex-col items-center bg-accent-soft px-6 pt-10 pb-6 text-center md:justify-between md:px-6 md:pt-12 lg:px-8">
                  <div className="flex flex-col items-center">
                    <AuthorPortrait author={author} size="lg" />
                    <h2
                      id={titleId}
                      className="mt-5 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-[2rem]"
                    >
                      {author.name}
                    </h2>
                    <p className="mt-3 inline-flex rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-on-accent">
                      {author.role}
                    </p>
                  </div>
                  <div className="mt-8 w-full">
                    <FinanceIllustration />
                  </div>
                </aside>

                {/* Content */}
                <div className="bg-surface px-5 pt-8 pb-8 sm:px-8 md:px-10 md:pt-12 lg:px-12 lg:pb-12">
                  <section aria-labelledby="author-about">
                    <h3
                      id="author-about"
                      className="pr-12 font-serif text-2xl font-semibold tracking-tight text-accent"
                    >
                      About {author.name}
                    </h3>
                    <div className="mt-3 space-y-3 leading-relaxed text-muted">
                      {author.about.map((p) => (
                        <p key={p.slice(0, 32)}>{p}</p>
                      ))}
                    </div>
                  </section>

                  <section aria-labelledby="author-expertise" className="mt-8">
                    <h3
                      id="author-expertise"
                      className="font-serif text-2xl font-semibold tracking-tight text-accent"
                    >
                      My Expertise
                    </h3>
                    <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                      {author.expertise.map(({ icon, label }) => {
                        const Icon = EXPERTISE_ICONS[icon];
                        return (
                          <li
                            key={label}
                            className="flex flex-col items-center gap-2.5 rounded-2xl border border-accent/10 bg-accent-soft/70 px-3 py-5 text-center"
                          >
                            <span className="flex size-11 items-center justify-center rounded-xl bg-surface text-accent shadow-[0_1px_2px_rgba(37,37,34,0.06)]">
                              <Icon
                                aria-hidden="true"
                                className="size-5"
                                strokeWidth={1.9}
                              />
                            </span>
                            <span className="text-sm font-semibold text-ink">
                              {label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </section>

                  <section aria-labelledby="author-approach" className="mt-8">
                    <h3
                      id="author-approach"
                      className="font-serif text-2xl font-semibold tracking-tight text-accent"
                    >
                      Editorial Approach
                    </h3>
                    <div className="mt-4 flex items-start gap-4 rounded-2xl border border-line bg-paper p-4 sm:p-5">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-on-accent">
                        <Target
                          aria-hidden="true"
                          className="size-5"
                          strokeWidth={1.9}
                        />
                      </span>
                      <p className="leading-relaxed text-muted">
                        {author.editorialApproach}
                      </p>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
