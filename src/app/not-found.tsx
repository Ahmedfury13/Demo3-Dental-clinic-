import type { Metadata } from "next";
import { BookButton } from "@/components/ui/ActionButtons";
import { ButtonLink } from "@/components/ui/Button";
import { Blob, Sparkle, ToothIcon } from "@/components/ui/Decor";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-40 text-center sm:pt-48">
      <Blob className="pointer-events-none absolute left-1/2 top-24 h-[28rem] w-[28rem] -translate-x-1/2 text-mint-200" />
      <div className="relative mx-auto max-w-xl">
        <span className="mx-auto grid h-24 w-24 animate-wiggle place-items-center rounded-[2rem] bg-coral-400 text-white shadow-pop">
          <ToothIcon className="h-14 w-14" />
        </span>
        <p className="mt-8 font-display text-sm font-extrabold uppercase tracking-[0.2em] text-coral-700">Error 404</p>
        <h1 className="h-display mt-3 text-[clamp(2.5rem,7vw,4.5rem)] font-extrabold">
          Oops – this page <span className="text-coral-600">lost a tooth.</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-charcoal-600">
          The page you&apos;re looking for has moved or doesn&apos;t exist. Let&apos;s get you back to something that
          makes you smile.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg" arrow>
            Back to home
          </ButtonLink>
          <BookButton size="lg" variant="charcoal" />
        </div>
        <Sparkle className="absolute -right-4 top-0 h-8 w-8 animate-wiggle text-coral-500" />
      </div>
    </section>
  );
}
