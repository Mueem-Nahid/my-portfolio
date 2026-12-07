"use client";

import { useSyncExternalStore } from "react";
import { cx } from "@/lib/cx";

type LocalTimeChipProps = {
  /** Shown before the time, e.g. "Dhaka" */
  city: string;
  /** IANA zone, e.g. "Asia/Dhaka" */
  timeZone: string;
  className?: string;
};

const formatters = new Map<string, Intl.DateTimeFormat>();
function formatterFor(timeZone: string) {
  let fmt = formatters.get(timeZone);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
    });
    formatters.set(timeZone, fmt);
  }
  return fmt;
}

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

/**
 * Small glass chip with the owner's local time — tells remote clients
 * which hours a reply is likely. Time renders client-side only (empty on
 * the server) so there is no hydration mismatch.
 */
export function LocalTimeChip({ city, timeZone, className }: LocalTimeChipProps) {
  const time = useSyncExternalStore(
    subscribe,
    () => formatterFor(timeZone).format(new Date()),
    () => "",
  );

  return (
    <span
      className={cx(
        "glass-pill inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs text-muted",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-signal" />
      <span>{city}</span>
      {time ? (
        <time className="font-medium text-ink tabular-nums">
          <span className="sr-only">local time </span>
          {time}
        </time>
      ) : null}
    </span>
  );
}
