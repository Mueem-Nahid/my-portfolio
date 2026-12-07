import Image from "next/image";
import portrait from "../../../public/images/Modern Professional Portrait.png";
import { cx } from "@/lib/cx";

type HeroPortraitProps = {
  name: string;
  className?: string;
};

/**
 * Hero portrait in a glass mat with a faint signal/warm glow behind it.
 * Below lg the photo is the hero's cover: wider crop and a dark fade at the
 * bottom, so the page's <h1> can overlap it (see HeroSection).
 */
export function HeroPortrait({ name, className }: HeroPortraitProps) {
  return (
    <figure className={cx("relative", className)}>
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(60%_55%_at_30%_20%,rgba(52,211,153,0.18),transparent_70%),radial-gradient(55%_50%_at_80%_90%,rgba(242,166,90,0.14),transparent_70%)] blur-2xl"
      />
      <div className="glass-pill rounded-[30px] p-1.5 lg:p-2">
        <div className="relative aspect-[5/6] overflow-hidden rounded-[24px] bg-panel lg:aspect-[4/5]">
          <Image
            src={portrait}
            alt={`Portrait of ${name}`}
            fill
            loading="eager"
            placeholder="blur"
            sizes="(min-width: 1024px) 320px, 100vw"
            className="object-cover object-[50%_12%] lg:object-[50%_18%]"
          />
          {/* Mobile cover fade — gives the overlapping name a dark ground */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-canvas via-canvas/75 to-transparent lg:hidden"
          />
        </div>
      </div>
    </figure>
  );
}
