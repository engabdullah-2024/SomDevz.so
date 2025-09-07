// app/page.tsx
"use client";

import Link from "next/link";
import { useReducedMotion, LazyMotion, m, domAnimation } from "framer-motion";
import { ArrowRight, Github, Sparkles, Globe, Users2, Star, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const stagger = {
    animate: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 } },
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="relative min-h-screen bg-background">
        {/* Background aesthetic */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[-10%] h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.primary.DEFAULT)_0%,transparent_60%)] opacity-20 blur-3xl" />
          <div className="absolute right-[-10%] top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-[conic-gradient(at_top_left,theme(colors.primary.DEFAULT),theme(colors.muted.DEFAULT),transparent)] opacity-30 blur-3xl" />
        </div>

        {/* Hero */}
        <header className="relative mx-auto max-w-6xl px-6 pt-24 pb-14 text-center">
          <m.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs/5 text-muted-foreground backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <Sparkles className="h-3.5 w-3.5" />
              Open community for Somali developers
            </span>
          </m.div>

          <m.h1
            className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl"
            {...fadeUp}
            transition={{ ...fadeUp.animate?.transition, delay: 0.05 }}
          >
            SomDevz — Code. Collaborate. Empower.
          </m.h1>

          <m.p
            className="mx-auto mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl"
            {...fadeUp}
            transition={{ ...fadeUp.animate?.transition, delay: 0.12 }}
          >
            A fast, modern, and inclusive hub where Somali developers discover projects,
            collaborate, learn, and showcase community impact.
          </m.p>

          <m.div
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
            {...fadeUp}
            transition={{ ...fadeUp.animate?.transition, delay: 0.18 }}
          >
            <Button asChild size="lg">
              <Link href="https://github.com/SomDevz" target="_blank" rel="noreferrer noopener">
                Join on GitHub <Github className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/projects">
                Explore Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </m.div>

          {/* Logo strip */}
          <m.div
            className="mx-auto mt-12 grid max-w-4xl grid-cols-2 items-center gap-6 opacity-80 sm:grid-cols-4"
            {...fadeUp}
            transition={{ ...fadeUp.animate?.transition, delay: 0.24 }}
          >
            {["SIMAD", "Hormuud", "SomTech", "OpenSource Africa"].map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center rounded-2xl border bg-background/50 px-4 py-3 text-sm text-muted-foreground backdrop-blur"
              >
                {brand}
              </div>
            ))}
          </m.div>
        </header>

        {/* Value props / stats */}
        <section className="relative mx-auto max-w-6xl px-6 pb-10">
          <m.div
            className="grid gap-6 sm:grid-cols-3"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            {[
              { icon: Users2, value: "120+", label: "Active Developers" },
              { icon: Star, value: "45+", label: "Open Projects" },
              { icon: CalendarDays, value: "15+", label: "Community Events" },
            ].map(({ icon: Icon, value, label }) => (
              <m.div key={label} variants={fadeUp}>
                <Card className="border-transparent bg-gradient-to-b from-background/90 to-muted/50 backdrop-blur">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="rounded-2xl border bg-background/60 p-2">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-lg">{label}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">{value}</p>
                  </CardContent>
                </Card>
              </m.div>
            ))}
          </m.div>
        </section>

        {/* Features */}
        <section className="relative mx-auto max-w-6xl px-6 py-14">
          <m.div className="mx-auto mb-8 max-w-2xl text-center" {...fadeUp}>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Built for modern collaboration</h2>
            <p className="mt-3 text-muted-foreground">
              Curated projects, contributor-friendly tooling, and community-first design.
            </p>
          </m.div>

          <m.div
            className="grid gap-6 md:grid-cols-3"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              {
                title: "Discover & Ship",
                desc: "Filter by tech, difficulty, and good first issues. Jump into real impact quickly.",
                icon: Globe,
              },
              {
                title: "Learn by Doing",
                desc: "Guides, MDX resources, and playbooks with copy-ready code blocks.",
                icon: Sparkles,
              },
              {
                title: "Community First",
                desc: "Profiles, events, and a welcoming code of conduct — inclusive by design.",
                icon: Users2,
              },
            ].map(({ title, desc, icon: Icon }) => (
              <m.div key={title} variants={fadeUp}>
                <Card className="group border-transparent bg-gradient-to-b from-background/90 to-muted/50 shadow-sm transition hover:shadow-md">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="rounded-2xl border bg-background/60 p-2 transition group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{desc}</p>
                  </CardContent>
                </Card>
              </m.div>
            ))}
          </m.div>
        </section>

        {/* CTA Panel */}
        <section className="relative mx-auto max-w-6xl px-6 pb-24">
          <m.div
            className="overflow-hidden rounded-2xl border bg-gradient-to-r from-background/90 to-muted/50 p-6 text-center backdrop-blur md:p-10"
            {...fadeUp}
            transition={{ ...fadeUp.animate?.transition, delay: 0.06 }}
          >
            <h3 className="text-2xl font-semibold md:text-3xl">Ready to contribute to Somali open-source?</h3>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
              Explore projects, claim a good-first-issue, and grow with the community.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/projects">
                  Explore Projects <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/about">Learn more</Link>
              </Button>
            </div>
          </m.div>
        </section>
      </div>
    </LazyMotion>
  );
}
