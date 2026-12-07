"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { cx } from "@/lib/cx";
import type { NavItem } from "@/components/organisms/Navbar";

type PrimaryNavProps = {
  items: NavItem[];
};

const sectionId = (href: string) => href.split("#")[1] ?? "";

/**
 * Desktop section nav in a floating glass pill. A lit highlight slides
 * under the section currently crossing the middle of the viewport, so the
 * nav doubles as a "you are here" marker while scrolling. On pages without
 * those sections (detail pages) the highlight simply stays hidden.
 */
export function PrimaryNav({ items }: PrimaryNavProps) {
  const [active, setActive] = useState<string | null>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());

  // Scroll spy: the section intersecting a thin band at mid-viewport wins.
  useEffect(() => {
    const ids = items.map((item) => sectionId(item.href)).filter(Boolean);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(ids.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  // Move the highlight imperatively — no re-render, compositor-only transform.
  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    if (!indicator) return;
    const link = active ? linkRefs.current.get(active) : undefined;
    if (!link) {
      indicator.style.opacity = "0";
      return;
    }
    const wasHidden = indicator.style.opacity !== "1";
    // Appear in place rather than sliding in from the pill's left edge.
    if (wasHidden) indicator.style.transitionProperty = "opacity";
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.style.opacity = "1";
    if (wasHidden) {
      requestAnimationFrame(() => {
        indicator.style.transitionProperty = "";
      });
    }
  }, [active]);

  return (
    <ul className="glass-pill relative flex items-center rounded-full p-1">
      <span
        ref={indicatorRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="absolute top-1 bottom-1 left-0 rounded-full bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[transform,width,opacity] duration-300 ease-out"
      />
      {items.map((item) => {
        const id = sectionId(item.href);
        const isActive = id !== "" && id === active;
        return (
          // No `relative` here: offsetLeft must be measured against the <ul>.
          <li key={item.href}>
            <NextLink
              ref={(el) => {
                if (el) linkRefs.current.set(id, el);
                else linkRefs.current.delete(id);
              }}
              href={item.href}
              aria-current={isActive ? "true" : undefined}
              className={cx(
                "relative z-10 block rounded-full px-3.5 py-1.5 text-sm transition-colors",
                isActive ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {item.label}
            </NextLink>
          </li>
        );
      })}
    </ul>
  );
}
