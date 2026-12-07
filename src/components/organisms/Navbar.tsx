import NextLink from "next/link";
import { BrandIcon } from "@/components/atoms/BrandIcon";
import { LocalTimeChip } from "@/components/molecules/LocalTimeChip";
import { MobileMenu } from "@/components/molecules/MobileMenu";
import { PrimaryNav } from "@/components/molecules/PrimaryNav";
import { ScrollToTopLink } from "@/components/molecules/ScrollToTopLink";

export type NavItem = {
  label: string;
  href: string;
};

type NavbarProps = {
  name: string;
  items: NavItem[];
  /** Persistent nav-level CTA (§4.3) — exactly one, scrolls to #services */
  cta?: NavItem;
  githubUrl?: string;
  /** City shown in the local-time chip, e.g. "Dhaka" */
  city?: string;
  timeZone?: string;
};

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toLowerCase();
}

/**
 * Sticky glass header. Desktop: wordmark · floating section pill (centered)
 * · GitHub, local time, CTA. Below lg: wordmark · time chip · round menu.
 */
export function Navbar({ name, items, cta, githubUrl, city, timeZone }: NavbarProps) {
  return (
    <header id="top" className="glass-band sticky top-0 z-50 border-b border-line">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]"
      >
        <ScrollToTopLink className="group inline-flex shrink-0 items-center gap-2.5 justify-self-start rounded-full">
          <span
            aria-hidden="true"
            className="glass-pill inline-flex size-9 items-center justify-center rounded-full text-[13px] font-bold tracking-tight text-signal transition-colors group-hover:text-ink"
          >
            {initials(name)}
          </span>
          <span className="whitespace-nowrap text-[15px] font-semibold tracking-tight text-ink">
            {name}
          </span>
        </ScrollToTopLink>

        <div className="hidden lg:block">
          <PrimaryNav items={items} />
        </div>

        <div className="flex items-center gap-2 justify-self-end">
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-1 hidden items-center gap-1.5 rounded-full px-2 py-1.5 text-sm text-muted transition-colors hover:text-ink lg:inline-flex"
            >
              <BrandIcon brand="github" size={15} />
              <span className="sr-only xl:not-sr-only">GitHub</span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ) : null}
          {city && timeZone ? (
            <LocalTimeChip city={city} timeZone={timeZone} className="hidden min-[380px]:inline-flex" />
          ) : null}
          {cta ? (
            <NextLink
              href={cta.href}
              className="hidden h-9 items-center whitespace-nowrap rounded-full bg-warm px-4 text-sm font-semibold text-canvas shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_20px_-10px_rgba(242,166,90,0.7)] transition-colors hover:bg-warm/90 lg:inline-flex"
            >
              {cta.label}
            </NextLink>
          ) : null}
          <MobileMenu items={items} cta={cta} />
        </div>
      </nav>
    </header>
  );
}
