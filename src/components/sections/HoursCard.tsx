"use client";

import { useEffect, useState } from "react";
import { Clock, Siren } from "lucide-react";
import { formatHours, formatTime, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

type Status = { dow: number; open: boolean; detail: string } | null;

/** Works out "now" in the clinic's timezone, so the badge is right for any visitor. */
function computeStatus(): Status {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: siteConfig.timezone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const today = siteConfig.hours.find((h) => h.short.toLowerCase() === get("weekday").slice(0, 3).toLowerCase());
  if (!today) return null;

  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const toMin = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };

  if (today.open && today.close) {
    if (minutes >= toMin(today.open) && minutes < toMin(today.close)) {
      return { dow: today.dow, open: true, detail: `Open now · until ${formatTime(today.close)}` };
    }
    if (minutes < toMin(today.open)) {
      return { dow: today.dow, open: false, detail: `Closed · opens today at ${formatTime(today.open)}` };
    }
  }
  return { dow: today.dow, open: false, detail: "Closed right now" };
}

export function HoursCard({ className, heading = "Opening hours" }: { className?: string; heading?: string }) {
  const [status, setStatus] = useState<Status>(null);

  useEffect(() => {
    const update = () => setStatus(computeStatus());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={cn("rounded-[2.5rem] bg-white p-5 shadow-soft sm:p-8", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-3 font-display text-2xl font-extrabold">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-mint-200 text-mint-800">
            <Clock aria-hidden="true" className="h-5 w-5" />
          </span>
          {heading}
        </h3>
        <p
          aria-live="polite"
          className={cn(
            "inline-flex min-h-8 items-center gap-2 rounded-full px-3.5 py-1 text-sm font-bold transition-opacity",
            status ? "opacity-100" : "opacity-0",
            status?.open ? "bg-mint-200 text-mint-900" : "bg-coral-100 text-coral-700",
          )}
        >
          <span
            aria-hidden="true"
            className={cn("h-2 w-2 rounded-full", status?.open ? "animate-pulse bg-mint-600" : "bg-coral-600")}
          />
          {status?.detail ?? "Checking…"}
        </p>
      </div>

      <ul className="mt-6 divide-y divide-charcoal-100">
        {siteConfig.hours.map((day) => {
          const isToday = status?.dow === day.dow;
          return (
            <li
              key={day.day}
              className={cn(
                "flex items-center justify-between gap-3 rounded-2xl px-3 py-3 text-[0.95rem] transition-colors sm:gap-4 sm:text-base",
                isToday && "bg-mint-100 shadow-[inset_4px_0_0_var(--color-coral-500)] sm:-mx-1 sm:px-4 sm:shadow-none",
              )}
            >
              <span className="flex items-center gap-2 font-semibold">
                {day.day}
                {isToday && (
                  <>
                    <span aria-hidden="true" className="hidden rounded-full bg-charcoal-900 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-white sm:inline">
                      Today
                    </span>
                    <span className="sr-only">(today)</span>
                  </>
                )}
              </span>
              <span className={cn("whitespace-nowrap text-right font-semibold", day.open ? "text-charcoal-700" : "text-coral-700")}>
                {formatHours(day)}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="mt-5 flex gap-3 rounded-2xl bg-coral-50 p-4 text-sm leading-relaxed text-charcoal-700">
        <Siren aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-coral-600" />
        {siteConfig.emergencyNote}
      </p>
    </div>
  );
}
