import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteLogo } from "@/components/site-logo";

export const metadata: Metadata = {
  title: "Example Card",
  description: "A simple example card for the FinWise test page.",
};

export default function TestPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[4.5rem] max-w-5xl items-center justify-between px-5 sm:px-8">
          <SiteLogo />

          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-brand-tint hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main className="relative flex min-h-[calc(100vh-4.5rem)] items-center justify-center overflow-hidden px-5 py-16 sm:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-sky/25 blur-[110px]" />
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage:
                "radial-gradient(ellipse 70% 60% at 50% 45%, black 10%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 60% at 50% 45%, black 10%, transparent 75%)",
            }}
          />
        </div>

        <div className="relative w-full max-w-md">
          <p className="mb-5 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
            Test route
          </p>

          <article className="rounded-[2rem] border border-brand/15 bg-brand-tint p-7 shadow-[0_32px_70px_-36px_rgba(19,115,191,0.45)] sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand ring-1 ring-brand/15">
                <SparklesIcon className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-brand/15 bg-brand/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brand">
                Example
              </span>
            </div>

            <h1 className="mt-6 text-2xl font-bold tracking-[-0.025em] text-foreground">
              A simple brand card.
            </h1>
            <p className="mt-3 text-sm leading-6 text-foreground/75">
              This card demonstrates the brand-tint background style used for
              cards across the FinWise interface. It is intentionally simple,
              responsive, and built with the project&apos;s existing Tailwind
              setup.
            </p>

            <div className="mt-6 rounded-2xl border border-brand/15 bg-white/70 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                Rule applied
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                Card backgrounds use the brand tint.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-brand/15 pt-5">
              <Button render={<Link href="/" />} nativeButton={false}>
                Back to FinWise
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
              <span className="text-xs font-medium text-muted-foreground">
                /test
              </span>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
