import Link from "next/link";
import { Calculator, ChevronRight, FilePenLine, Layers, type LucideIcon } from "lucide-react";
import { footerNav, siteConfig } from "@/lib/site-config";
import { CookieSettingsButton } from "./cookie-settings-button";
import { Logo } from "./logo";

const COLUMN_ICONS: Record<string, LucideIcon> = {
  Calculators: Calculator,
  Blog: FilePenLine,
  About: Layers,
};

/** Brand marks (Simple Icons paths, 24×24). Lucide has no brand logos. */
const SOCIAL: { key: keyof typeof siteConfig.social; label: string; path: string }[] = [
  {
    key: "youtube",
    label: "YouTube",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    key: "pinterest",
    label: "Pinterest",
    path: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z",
  },
  {
    key: "facebook",
    label: "Facebook",
    path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  },
  {
    key: "x",
    label: "X",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

const linkClass =
  "group/link -mx-2 flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-[0.92rem] text-ink/80 underline decoration-transparent decoration-1 underline-offset-4 transition-[color,background-color,text-decoration-color] duration-200 ease-out hover:bg-accent-soft/70 hover:text-accent-deep hover:decoration-current focus-visible:bg-accent-soft/70 focus-visible:text-accent-deep focus-visible:decoration-current";

function Chevron() {
  return (
    <ChevronRight
      aria-hidden="true"
      className="size-3.5 shrink-0 text-accent transition-[color,transform] duration-200 ease-out group-hover/link:text-accent-deep group-focus-visible/link:text-accent-deep motion-safe:group-hover/link:translate-x-1 motion-safe:group-focus-visible/link:translate-x-1"
      strokeWidth={2.5}
    />
  );
}

/** Calculator, coins and leaves under the brand text. */
function BrandIllustration() {
  return (
    <svg
      viewBox="0 0 180 80"
      aria-hidden="true"
      className="mt-5 h-auto w-32 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1"
    >
      <ellipse cx="90" cy="74" rx="82" ry="5" className="fill-accent/10" />
      <path d="M22 74c-6-16-2-30 8-40" className="fill-none stroke-sage" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30 34c-12 0-18 8-18 16 10-1 17-7 18-16Z" className="fill-sage" />
      <path d="M26 54c10-2 16-9 16-17-9 2-15 8-16 17Z" className="fill-sage/70" />
      <rect x="56" y="12" width="44" height="62" rx="8" className="fill-accent" />
      <rect x="62" y="19" width="32" height="13" rx="3" className="fill-surface" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={62 + col * 11.5}
            y={37 + row * 11.5}
            width="9"
            height="8"
            rx="2"
            className={row === 2 && col === 2 ? "fill-clay" : "fill-surface/80"}
          />
        )),
      )}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse cx="128" cy={70 - i * 7} rx="16" ry="5" className="fill-clay" />
          <ellipse cx="128" cy={68 - i * 7} rx="16" ry="5" className="fill-[#e2cc9c]" />
        </g>
      ))}
      <ellipse cx="158" cy="71" rx="12" ry="4" className="fill-clay" />
      <ellipse cx="158" cy="69" rx="12" ry="4" className="fill-[#e2cc9c]" />
    </svg>
  );
}

/** Layered rolling hills along the bottom edge, with a small house and trees on the right. */
function FooterLandscape() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0">
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="block h-12 w-full sm:h-14">
        <path d="M0 60C180 20 360 30 540 55s360 40 540 10 300-40 360-30v75H0Z" className="fill-accent-soft" />
        <path d="M0 80c200-30 420-35 640-10s420 30 560 5 220-20 240-15v50H0Z" className="fill-sage/25" />
        <path d="M0 96c240-18 480-20 720-6s480 16 720-4v24H0Z" className="fill-accent/15" />
      </svg>
      <svg
        viewBox="0 0 160 90"
        className="pointer-events-auto absolute right-4 bottom-2 h-auto w-20 transition-transform duration-300 ease-out motion-safe:hover:-translate-y-1 sm:right-8 sm:w-24"
      >
        {/* trees */}
        <rect x="22" y="56" width="4" height="22" rx="2" className="fill-accent/70" />
        <ellipse cx="24" cy="48" rx="13" ry="17" className="fill-sage" />
        <rect x="136" y="60" width="4" height="18" rx="2" className="fill-accent/70" />
        <ellipse cx="138" cy="52" rx="11" ry="14" className="fill-sage/80" />
        {/* house */}
        <path d="M48 46 80 20l32 26" className="fill-accent" />
        <path d="M44 48 80 18l36 30" className="fill-none stroke-accent" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="54" y="46" width="52" height="34" rx="2" className="fill-surface" />
        <rect x="74" y="58" width="12" height="22" rx="1.5" className="fill-accent" />
        <rect x="59" y="54" width="10" height="9" rx="1.5" className="fill-clay" />
        <rect x="91" y="54" width="10" height="9" rx="1.5" className="fill-clay" />
        <rect x="96" y="22" width="7" height="14" className="fill-accent" />
      </svg>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const socials = SOCIAL.filter((s) => siteConfig.social[s.key]);

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-line bg-paper">
      <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-8 px-4 pt-10 pb-6 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:gap-x-0">
        {/* Brand */}
        <div className="lg:border-r lg:border-line lg:pr-10">
          <Link
            href="/"
            className="inline-block rounded-md transition-[transform,opacity] duration-300 ease-out hover:opacity-90 motion-safe:hover:scale-[1.03]"
            aria-label={`${siteConfig.name} — home`}>
            <Logo className="h-12" />
          </Link>
          <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-muted">
            Free, private loan calculators and plain-English guides to help you compare loans, plan payments, and make
            smarter financial decisions.
          </p>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2.5" aria-label={`${siteConfig.name} on social media`}>
              {socials.map(({ key, label, path }) => (
                <li key={key}>
                  <a
                    href={siteConfig.social[key]!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-accent/30 bg-surface text-accent transition-[background-color,border-color,color,transform] duration-200 hover:border-accent hover:bg-accent-soft hover:text-accent-deep focus-visible:bg-accent-soft motion-safe:hover:scale-110"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
                      <path d={path} />
                    </svg>
                    <span className="sr-only">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <BrandIllustration />
        </div>

        {/* Link columns */}
        {footerNav.map((group) => {
          const Icon = COLUMN_ICONS[group.heading] ?? Layers;
          const headingId = `footer-${group.heading.toLowerCase()}`;
          return (
            <nav key={group.heading} aria-labelledby={headingId} className="lg:pl-10">
              <div className="group/heading flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent transition-[background-color,color,transform] duration-300 ease-out group-hover/heading:bg-accent group-hover/heading:text-on-accent motion-safe:group-hover/heading:-rotate-6">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.9} />
                </span>
                <h2 id={headingId} className="text-lg font-bold text-accent transition-colors duration-200 group-hover/heading:text-accent-deep">
                  {group.heading}
                </h2>
              </div>
              <ul className="mt-3 divide-y divide-line">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      <Chevron />
                      {link.label}
                    </Link>
                  </li>
                ))}
                {group.heading === "About" && (
                  <li>
                    <CookieSettingsButton
                      className={`${linkClass} w-full text-left`}
                      label="Cookie Settings"
                      icon={<Chevron />}
                    />
                  </li>
                )}
              </ul>
            </nav>
          );
        })}
      </div>

      {/* Bottom bar; the bottom padding leaves room for the hills. */}
      <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <p className="border-t border-line pt-4 text-sm text-muted">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
      <FooterLandscape />
    </footer>
  );
}
