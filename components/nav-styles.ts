/**
 * Shared look for the desktop header links. The active state comes from
 * `data-active="true"` on the surrounding <li class="group/item">, set by
 * HeaderNav from the current path.
 */
export const navLinkClass = [
  "relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-[0.93rem] font-semibold whitespace-nowrap xl:px-3.5",
  "text-accent transition-[background-color,color,transform] duration-200 ease-out",
  "hover:bg-accent-soft hover:text-accent-deep focus-visible:bg-accent-soft focus-visible:text-accent-deep motion-safe:hover:-translate-y-0.5",
  // Underline that grows from left to right; not shown on the active (filled) item.
  "after:pointer-events-none after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-current after:transition-transform after:duration-300 after:ease-out",
  "hover:after:scale-x-100 focus-visible:after:scale-x-100 group-data-[active=true]/item:after:hidden",
  "group-data-[active=true]/item:bg-accent! group-data-[active=true]/item:text-on-accent!",
  "group-data-[active=true]/item:shadow-[0_1px_3px_rgba(32,92,64,0.35)]",
].join(" ");

/**
 * Menu icon next to a label. Hidden below 1280px so the menu still fits on
 * smaller laptops.
 */
export const navIconClass = "hidden size-4 shrink-0 xl:block";

/** Round outlined header button (search, theme toggle). */
export const headerIconButtonClass =
  "inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-accent/35 bg-surface text-accent transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out hover:border-accent hover:bg-accent-soft hover:text-accent-deep hover:shadow-[0_2px_8px_-2px_rgba(22,78,59,0.25)] focus-visible:bg-accent-soft motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95";
