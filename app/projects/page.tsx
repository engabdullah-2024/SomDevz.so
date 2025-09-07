// app/projects/page.tsx
"use client";

import Link from "next/link";
import { LazyMotion, m, domAnimation, useReducedMotion } from "framer-motion";
import {
  Hammer,
  Sparkles,
  Stars,
  Rocket,
  Github,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProjectsPage() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  const stagger = {
    animate: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 } },
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="relative min-h-screen bg-background">
        {/* Background glows */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[-14%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.primary.DEFAULT)_0%,transparent_60%)] opacity-15 blur-3xl" />
          <div className="absolute right-[-12%] bottom-[-14%] h-[28rem] w-[28rem] rounded-full bg-[conic-gradient(at_top_left,theme(colors.muted.DEFAULT),transparent,theme(colors.primary.DEFAULT))] opacity-25 blur-3xl" />
        </div>

        {/* Hero */}
        <section className="relative mx-auto max-w-6xl px-6 pt-24 pb-8">
          <m.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs/5 text-muted-foreground backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <Stars className="h-3.5 w-3.5" />
              Projects
            </span>
          </m.div>

          <m.h1
            className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.05 }}
          >
            Discover & ship together
          </m.h1>

          <m.p
            className="mt-4 max-w-2xl text-pretty text-muted-foreground md:text-lg"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.12 }}
          >
            Curated open-source projects, contributor-friendly tooling, and
            community-led roadmaps — all in one place.
          </m.p>
        </section>

        {/* Coming soon banner */}
        <section className="relative mx-auto max-w-6xl px-6 pb-10">
          <m.div
            className="overflow-hidden rounded-2xl border bg-gradient-to-r from-background/90 to-muted/50 p-4 md:p-6 backdrop-blur"
            {...fadeUp}
          >
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl border bg-background/70 p-2">
                  <Rocket className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold md:text-2xl">Coming soon</h2>
                  <p className="mt-1 max-w-prose text-sm text-muted-foreground">
                    We’re finalizing the Projects directory with filters, good-first-issues,
                    and live activity. Be first to know when it launches.
                  </p>
                </div>
              </div>

              <div className="flex w-full flex-col gap-2 sm:flex-row md:w-auto">
                <Button asChild className="rounded-xl">
                  <Link href="https://github.com/SomDevz" target="_blank" rel="noreferrer noopener">
                    <Github className="mr-2 h-4 w-4" />
                    Follow on GitHub
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-xl">
                  <Link href="/projects/submit">
                    Submit a project <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </m.div>
        </section>

        {/* Preview skeletons */}
        <section className="relative mx-auto max-w-6xl px-6 pb-24">
          <m.div
            className="grid gap-6 md:grid-cols-2"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <m.div key={i} variants={fadeUp}>
                <Card className="group border-transparent bg-gradient-to-b from-background/90 to-muted/50 shadow-sm backdrop-blur">
                  <CardHeader className="flex flex-row items-start gap-3">
                    <div className="rounded-2xl border bg-background/60 p-2">
                      {i % 2 === 0 ? (
                        <Hammer className="h-5 w-5" />
                      ) : (
                        <Sparkles className="h-5 w-5" />
                      )}
                    </div>
                    <div className="w-full">
                      <CardTitle className="flex items-center justify-between text-base">
                        <span className="inline-flex items-center gap-2">
                          <span className="inline-block h-4 w-40 animate-pulse rounded-md bg-muted/70" />
                        </span>
                        <span className="inline-block h-4 w-20 animate-pulse rounded-md bg-muted/70" />
                      </CardTitle>
                      <div className="mt-2 space-y-2">
                        <p className="h-4 w-5/6 animate-pulse rounded-md bg-muted/60" />
                        <p className="h-4 w-3/4 animate-pulse rounded-md bg-muted/50" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {["TypeScript", "Next.js", "Good first issue"].map((t, idx) => (
                        <span
                          key={`${i}-${idx}`}
                          className="inline-flex items-center rounded-full border px-2.5 py-1 text-xs text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="rounded-xl" disabled>
                      Browse issues
                    </Button>
                  </CardContent>
                </Card>
              </m.div>
            ))}
          </m.div>

          {/* Empty/Coming soon card */}
          <m.div
            className="mt-8 rounded-2xl border bg-background/60 p-6 text-center backdrop-blur"
            {...fadeUp}
          >
            <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
              The Projects directory is under active development. You’ll soon be able to
              filter by stack, difficulty, and status — and jump straight into{" "}
              <span className="font-medium text-foreground">good first issues</span>.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Button asChild size="sm" variant="outline" className="rounded-xl">
                <Link href="/about#coc">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Read contribution guide
                </Link>
              </Button>
              <Button asChild size="sm" className="rounded-xl">
                <Link href="/projects/submit">
                  Submit your project
                </Link>
              </Button>
            </div>
          </m.div>
        </section>
      </div>
    </LazyMotion>
  );
}
