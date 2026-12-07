"use client";

import { useEffect, useRef, useState } from "react";
import NextLink from "next/link";
import { Menu, X } from "lucide-react";
import { Icon } from "@/components/atoms/Icon";
import { NavLink } from "@/components/molecules/NavLink";
import type { NavItem } from "@/components/organisms/Navbar";

type MobileMenuProps = {
  items: NavItem[];
  cta?: NavItem;
};

/**
 * Round glass menu button for <lg viewports, opening a glass sheet with the
 * section links and the CTA. Closes on navigate, Escape or an outside tap.
 */
export function MobileMenu({ items, cta }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative lg:hidden"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="glass-pill inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-white/[0.08]"
      >
        <Icon icon={open ? X : Menu} size={18} />
      </button>
      {open ? (
        <div
          id="mobile-menu"
          className="glass-pill glass-dense absolute top-full right-0 z-50 mt-3 w-64 rounded-3xl p-2"
        >
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block min-h-11 rounded-2xl px-4 py-3 text-base hover:bg-white/[0.06]"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          {cta ? (
            <NextLink
              href={cta.href}
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-warm px-4 text-sm font-semibold text-canvas transition-colors hover:bg-warm/90"
            >
              {cta.label}
            </NextLink>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
