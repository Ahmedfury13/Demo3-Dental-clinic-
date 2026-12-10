import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "coral"
  | "charcoal"
  | "mint"
  | "white"
  | "outline"
  | "outlineLight"
  | "whatsapp"
  | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  coral:
    "bg-coral-500 text-charcoal-900 shadow-coral hover:bg-coral-400 hover:shadow-[0_18px_34px_-12px_rgb(255_111_89/0.8)]",
  charcoal: "bg-charcoal-900 text-white shadow-soft hover:bg-charcoal-700",
  mint: "bg-mint-300 text-charcoal-900 hover:bg-mint-400",
  white: "bg-white text-charcoal-900 shadow-soft hover:bg-cream",
  outline:
    "border-2 border-charcoal-900 text-charcoal-900 hover:bg-charcoal-900 hover:text-white",
  outlineLight: "border-2 border-white/80 text-white hover:bg-white hover:text-charcoal-900",
  whatsapp:
    "bg-[#25d366] text-charcoal-900 shadow-[0_14px_30px_-12px_rgb(37_211_102/0.7)] hover:bg-[#3be077]",
  ghost: "text-charcoal-900 hover:bg-charcoal-900/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-sm gap-1.5",
  md: "min-h-12 px-6 text-[0.95rem] gap-2",
  lg: "min-h-14 px-7 text-base gap-2.5",
};

export function buttonStyles(
  variant: ButtonVariant = "coral",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(
    "group/btn inline-flex select-none items-center justify-center whitespace-nowrap rounded-full font-bold",
    "transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  /** Show an arrow that nudges forward on hover */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * One link component for every button on the site.
 * Internal paths use next/link, tel:/mailto: use a plain anchor and
 * http(s) links open in a new tab.
 */
export function ButtonLink({
  href,
  variant = "coral",
  size = "md",
  icon,
  arrow = false,
  className,
  children,
  onClick,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonStyles(variant, size, className);
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
        />
      )}
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} onClick={onClick} {...rest}>
        {content}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {content}
    </a>
  );
}
