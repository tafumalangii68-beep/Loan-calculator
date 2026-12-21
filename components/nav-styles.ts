/**
 * Shared look for the desktop header links. The active state comes from
 * `data-active="true"` on the surrounding <li class="group/item">, set by
 * HeaderNav from the current path.
 */
export const navLinkClass = [
  "inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.93rem] font-semibold whitespace-nowrap xl:px-3.5",
  "text-accent transition-[background-color,color,transform] duration-200 hover:-translate-y-px hover:bg-accent-soft hover:text-accent-strong",
  "group-data-[active=true]/item:bg-accent group-data-[active=true]/item:text-on-accent",
  "group-data-[active=true]/item:shadow-[0_1px_3px_rgba(32,92,64,0.35)]",
].join(" ");

/**
 * Menu icon next to a label. Hidden below 1280px so the menu still fits on
 * smaller laptops.
 */
export const navIconClass = "hidden size-4 shrink-0 xl:block";

/** Round outlined header button (search, theme toggle). */
export const headerIconButtonClass =
  "inline-flex size-10 items-center justify-center rounded-full border border-accent/35 bg-surface text-accent transition-colors duration-200 hover:border-accent hover:bg-accent-soft";
