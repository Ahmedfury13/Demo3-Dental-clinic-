import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("h-10 w-10 shrink-0", className)}>
      <rect width="40" height="40" rx="14" fill="#62cba3" />
      <path
        d="M12 13.5c0-2.2 1.9-3.5 4.2-3.5 1.4 0 2.5.5 3.8.5s2.4-.5 3.8-.5c2.3 0 4.2 1.3 4.2 3.5 0 3-1.4 4.6-1.8 7.2-.3 2-.7 7.3-2.6 7.3-1.7 0-1.7-4.6-3.6-4.6s-1.9 4.6-3.6 4.6c-1.9 0-2.3-5.3-2.6-7.3C13.4 18.1 12 16.5 12 13.5Z"
        fill="#fff"
      />
      <path
        d="M16.3 15.2c.9 1.1 2.1 1.7 3.7 1.7s2.8-.6 3.7-1.7"
        stroke="#ff6f59"
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M32 4c.3 2.6 2.4 4.7 5 5-2.6.3-4.7 2.4-5 5-.3-2.6-2.4-4.7-5-5 2.6-.3 4.7-2.4 5-5Z" fill="#ff6f59" />
    </svg>
  );
}

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} – home`}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark className="transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-extrabold tracking-tight",
            light ? "text-white" : "text-charcoal-900",
          )}
        >
          Smile<span className="text-coral-500">Craft</span>
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-bold uppercase tracking-[0.28em]",
            light ? "text-mint-300" : "text-mint-700",
          )}
        >
          Dental Care
        </span>
      </span>
    </Link>
  );
}
