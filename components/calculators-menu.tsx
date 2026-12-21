import Link from "next/link";
import { Calculator, ChevronDown } from "lucide-react";
import { calculatorNav } from "@/lib/site-config";
import { DropdownShell } from "./dropdown-shell";
import { navIconClass, navLinkClass } from "./nav-styles";

/**
 * "Calculators" item for the desktop header: a button that opens a panel of
 * calculator links on hover and on keyboard focus (see DropdownShell).
 */
export function CalculatorsMenu({ label }: { label: string }) {
  return (
    <DropdownShell>
      <button type="button" aria-haspopup="true" className={`${navLinkClass} cursor-default`}>
        <Calculator aria-hidden="true" className={navIconClass} strokeWidth={2} />
        {label}
        <ChevronDown
          aria-hidden="true"
          className="size-4 transition-transform duration-300 ease-out group-hover:rotate-180 group-focus-within:rotate-180 group-data-closed:rotate-0!"
        />
      </button>
      <div className="invisible absolute top-full left-1/2 z-40 w-[26rem] -translate-x-1/2 pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 group-data-closed:invisible! group-data-closed:opacity-0!">
        <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-3 shadow-lg">
          <p className="px-2 pt-1 pb-2 text-xs font-semibold tracking-wide text-muted uppercase">Loan calculators</p>
          <ul>
            {calculatorNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group/dd block cursor-pointer rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-accent-soft focus-visible:bg-accent-soft"
                >
                  <span className="block font-semibold text-ink transition-colors duration-200 group-hover/dd:text-accent-deep group-focus-visible/dd:text-accent-deep">{link.label}</span>
                  {link.description && <span className="mt-0.5 block text-sm text-muted">{link.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </DropdownShell>
  );
}
