import Image from "next/image";
import portrait from "../../../public/images/Modern Professional Portrait.png";

type HeroPortraitProps = {
  name: string;
  className?: string;
};

/**
 * Hero portrait in a glass frame. The photo's light studio backdrop would
 * glare on the dark page, so it sits inside a lifted glass mat with a faint
 * signal/warm glow behind it — the same two-layer glass as the header.
 */
export function HeroPortrait({ name, className }: HeroPortraitProps) {
  return (
    <figure className={className}>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(60%_55%_at_30%_20%,rgba(52,211,153,0.18),transparent_70%),radial-gradient(55%_50%_at_80%_90%,rgba(242,166,90,0.14),transparent_70%)] blur-2xl"
        />
        <div className="glass-pill rounded-[30px] p-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-panel">
            <Image
              src={portrait}
              alt={`Portrait of ${name}`}
              fill
              loading="eager"
              placeholder="blur"
              sizes="(min-width: 1024px) 320px, 240px"
              className="object-cover object-[50%_18%]"
            />
          </div>
        </div>
      </div>
    </figure>
  );
}
