import NextLink from "next/link";
import { Reveal } from "@/components/atoms/Reveal";
import { HeroPortrait } from "@/components/organisms/HeroPortrait";
import { HeroStatusCard } from "@/components/organisms/HeroStatusCard";
import type { Profile } from "@/lib/content";

type HeroSectionProps = {
  profile: Profile;
};

/**
 * One DOM order, two layouts.
 * Mobile: photo as a full-width cover with the name overlapping its faded
 *   bottom edge → role → tagline → CTAs → status card.
 * lg+: text column (status, name, role, tagline, CTAs) vertically centred
 *   beside the framed portrait. Rows 1 and 7 are flexible spacers.
 */
export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="hero" aria-label="Introduction" className="pt-4 pb-16 sm:pt-10 lg:pt-20 lg:pb-24">
      <Reveal>
        <div className="grid gap-y-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:grid-rows-[1fr_repeat(5,auto)_1fr] lg:gap-x-16 lg:gap-y-6">
          <HeroPortrait
            name={profile.name}
            className="mx-auto w-full max-w-md lg:col-start-2 lg:row-span-7 lg:row-start-1 lg:max-w-none lg:self-center"
          />

          <h1 className="relative z-10 -mt-[5.5rem] px-5 text-[2.6rem] leading-[1.02] font-semibold tracking-tight text-balance text-ink sm:-mt-24 sm:px-7 sm:text-5xl lg:col-start-1 lg:row-start-3 lg:mt-0 lg:px-0">
            {profile.name}
          </h1>

          <p className="px-1 text-base text-ink lg:col-start-1 lg:row-start-4 lg:-mt-3 lg:px-0 lg:text-lg">
            {profile.title}
            <span className="mt-0.5 block text-sm text-muted">
              Building toward AI/ML engineering
            </span>
          </p>

          <p className="max-w-prose px-1 text-[15px] leading-relaxed text-muted lg:col-start-1 lg:row-start-5 lg:px-0 lg:text-base">
            {profile.tagline}
          </p>

          <div className="grid grid-cols-2 gap-3 px-1 sm:flex lg:col-start-1 lg:row-start-6 lg:px-0">
            <NextLink
              href="/#services"
              className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full bg-warm px-6 text-sm font-semibold text-canvas shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_24px_-12px_rgba(242,166,90,0.8)] transition-colors hover:bg-warm/90"
            >
              Work with me
            </NextLink>
            <NextLink
              href="/#work"
              className="glass-pill inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-sm font-medium text-ink transition-colors hover:bg-white/[0.08]"
            >
              See my work
            </NextLink>
          </div>

          <div className="mt-2 lg:col-start-1 lg:row-start-2 lg:mt-0">
            <HeroStatusCard
              statusLine={profile.statusLine}
              location={profile.location}
              currentlyLine={profile.currentlyLine}
              responseTime={profile.responseTime}
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
