import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Sparkle } from "./Decor";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
};

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.8rem] font-bold uppercase tracking-[0.14em]",
        tone === "light" ? "bg-mint-200 text-mint-900" : "bg-white/10 text-mint-200",
      )}
    >
      <Sparkle className="h-3.5 w-3.5 text-coral-500" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  className,
}: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <Tag
        className={cn(
          "h-display mt-5 text-[clamp(2.1rem,4.6vw,3.75rem)] font-extrabold",
          tone === "light" ? "text-charcoal-900" : "text-white",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-5 text-[1.05rem] leading-relaxed sm:text-lg",
            tone === "light" ? "text-charcoal-600" : "text-charcoal-200",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5 text-coral-500", className)} role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
        </svg>
      ))}
    </span>
  );
}
