// app/about/page.tsx
"use client";

import Link from "next/link";
import { LazyMotion, m, domAnimation, useReducedMotion } from "framer-motion";
import {
  Users2,
  ShieldCheck,
  HeartHandshake,
  Globe,
  Target,
  Award,
  GitPullRequest,
  GitBranch,
  MapPin,
  Mail,
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function AboutPage() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  const stagger = {
    animate: {
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 },
    },
  };

  // 👉 Replace with real founder details/images when ready
  const founder = {
    name: "Eng Abdullah",
    title: "Founder & CEO",
    location: "Mogadishu, SO",
    avatar: "https://avatars.githubusercontent.com/u/173546517?v=4", // placeholder avatar
    github: "https://github.com/somdevz",
    linkedin: "https://www.linkedin.com",
    twitter: "https://twitter.com",
    email: "hello@somdevz.dev",
    bio: `Eng Abdullah launched SomDevz to make collaboration and learning in the Somali developer
    ecosystem radically accessible. With a background in frontend platforms and OSS communities,
    he focuses on mentorship, contributor experience, and shipping impactful tools for the region.`,
    highlights: [
      "Built contributor-friendly workflows & playbooks",
      "Mentored first-time OSS contributors",
      "Partnered with universities & local tech hubs",
    ],
  } as const;

  const maintainers = [
    {
      name: "Ayaan Abdullahi",
      role: "Lead Maintainer",
      avatar: "https://avatars.githubusercontent.com/u/9919?v=4",
      github: "https://github.com/ayaan",
      location: "Hargeisa, SO",
    },
    {
      name: "Mohamed Ali",
      role: "Core Maintainer",
      avatar: "https://avatars.githubusercontent.com/u/583231?v=4",
      github: "https://github.com/mali",
      location: "Mogadishu, SO",
    },
    {
      name: "Ifrah Warsame",
      role: "DX & Docs",
      avatar: "https://avatars.githubusercontent.com/u/139426?v=4",
      github: "https://github.com/ifrah",
      location: "Nairobi, KE",
    },
  ] as const;

  const partners = [
    { name: "SIMAD University", href: "#", logoText: "SIMAD" },
    { name: "Hormuud Tech", href: "#", logoText: "Hormuud" },
    { name: "SomTech Labs", href: "#", logoText: "SomTech" },
    { name: "Open Source Africa", href: "#", logoText: "OSA" },
  ] as const;

  return (
    <LazyMotion features={domAnimation}>
      <div className="relative min-h-screen bg-background">
        {/* Background glows */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[-15%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.primary.DEFAULT)_0%,transparent_60%)] opacity-15 blur-3xl" />
          <div className="absolute left-[-10%] bottom-[-10%] h-[26rem] w-[26rem] rounded-full bg-[conic-gradient(at_bottom_left,theme(colors.muted.DEFAULT),transparent,theme(colors.primary.DEFAULT))] opacity-25 blur-3xl" />
        </div>

        {/* Hero */}
        <section className="relative mx-auto max-w-6xl px-6 pt-24 pb-10 text-center">
          <m.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs/5 text-muted-foreground backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <Globe className="h-3.5 w-3.5" />
              About SomDevz
            </span>
          </m.div>

          <m.h1
            className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.05 }}
          >
            Code. Collaborate. Empower.
          </m.h1>

          <m.p
            className="mx-auto mt-4 max-w-3xl text-pretty text-lg text-muted-foreground md:text-xl"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.12 }}
          >
            We’re a community-driven hub where Somali developers discover open-source
            projects, learn together, and showcase real-world impact—locally and globally.
          </m.p>

          <m.div
            className="mt-8 flex items-center justify-center gap-3"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.18 }}
          >
            <Button asChild size="lg">
              <Link href="/projects">Explore Projects</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="https://github.com/SomDevz" target="_blank" rel="noreferrer noopener">
                Join on GitHub
              </Link>
            </Button>
          </m.div>
        </section>

        <Separator className="mx-auto max-w-6xl" />

        {/* Founder & CEO Spotlight */}
        <section className="relative mx-auto max-w-6xl px-6 py-10">
          <m.div
            className="mb-6 flex items-center justify-between gap-4"
            {...fadeUp}
          >
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Founder & CEO
            </h2>
            <div className="text-xs text-muted-foreground">
              Leading SomDevz strategy, partnerships, and contributor experience.
            </div>
          </m.div>

          <m.div
            className="grid items-stretch gap-6 md:grid-cols-[1fr,1.2fr]"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Left: compact profile card */}
            <m.div variants={fadeUp}>
              <Card className="border-transparent bg-gradient-to-b from-background/90 to-muted/50 shadow-sm backdrop-blur">
                <CardHeader className="flex flex-row items-start gap-4">
                  <img
                    src={founder.avatar}
                    alt={founder.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-2xl border object-cover"
                  />
                  <div>
                    <CardTitle className="text-base">{founder.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{founder.title}</p>
                    <div className="mt-2 inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {founder.location}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Quick facts */}
                  <div className="flex flex-wrap gap-1.5">
                    {["Mentor", "OSS Advocate", "DX-first"].map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full border px-2.5 py-1 text-xs text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Socials */}
                  <div className="flex items-center gap-2">
                    <Button asChild variant="outline" size="sm" className="rounded-xl">
                      <Link href={founder.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="rounded-xl">
                      <Link href={founder.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                        <Linkedin className="mr-2 h-4 w-4" />
                        LinkedIn
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="rounded-xl">
                      <Link href={founder.twitter} target="_blank" rel="noreferrer noopener" aria-label="Twitter/X">
                        <Twitter className="mr-2 h-4 w-4" />
                        X
                      </Link>
                    </Button>
                  </div>

                  {/* Contact */}
                  <Button asChild className="w-full rounded-xl">
                    <Link href={`mailto:${founder.email}`}>
                      <Mail className="mr-2 h-4 w-4" />
                      Contact
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </m.div>

            {/* Right: bio + larger image */}
            <m.div variants={fadeUp}>
              <div className="grid gap-4 md:grid-cols-[auto,1fr]">
                <div className="overflow-hidden rounded-2xl border">
                  <img
                    src={founder.avatar}
                    alt={`${founder.name} portrait`}
                    width={240}
                    height={240}
                    className="h-56 w-56 object-cover md:h-full md:w-64"
                  />
                </div>
                <div className="rounded-2xl border bg-background/60 p-4 backdrop-blur md:p-6">
                  <h3 className="text-lg font-semibold">{founder.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{founder.title}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{founder.bio}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                    {founder.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Button asChild size="sm">
                      <Link href="/projects">Explore projects</Link>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <Link href="https://github.com/SomDevz" target="_blank" rel="noreferrer noopener">
                        Contribute on GitHub
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </m.div>
          </m.div>
        </section>

        {/* Mission & Values */}
        <section className="relative mx-auto max-w-6xl px-6 py-14">
          <m.div
            className="grid gap-6 md:grid-cols-3"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              {
                title: "Mission",
                desc: "Build a fast, inclusive hub for Somali developers to collaborate, learn, and contribute to open-source.",
                icon: Target,
              },
              {
                title: "Values",
                desc: "Community-first, transparency, accessibility, and continuous learning.",
                icon: ShieldCheck,
              },
              {
                title: "Impact",
                desc: "Mentorship, good-first-issues, and projects that solve real problems in Somali communities.",
                icon: HeartHandshake,
              },
            ].map(({ title, desc, icon: Icon }) => (
              <m.div key={title} variants={fadeUp}>
                <Card className="border-transparent bg-gradient-to-b from-background/90 to-muted/50 shadow-sm backdrop-blur">
                  <CardHeader className="flex flex-row items-center gap-3">
                    <div className="rounded-2xl border bg-background/60 p-2">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </CardContent>
                </Card>
              </m.div>
            ))}
          </m.div>
        </section>

        {/* Governance & How We Work */}
        <section className="relative mx-auto max-w-6xl px-6 py-8">
          <div className="grid gap-6 md:grid-cols-2">
            <m.div {...fadeUp}>
              <Card className="border-transparent bg-gradient-to-b from-background/90 to-muted/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users2 className="h-5 w-5" />
                    Governance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <p>
                    SomDevz is maintained by a small core team and guided by community feedback.
                    We follow a lightweight RFC process and practice transparent decision-making.
                  </p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Public roadmap and RFC discussion threads</li>
                    <li>Maintainer rotation and reviewer assignments</li>
                    <li>Code of Conduct enforcement and incident response</li>
                  </ul>
                  <div className="mt-3">
                    <Link href="/about#coc" className="inline-flex items-center gap-1 hover:underline">
                      Read the Code of Conduct <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </m.div>

            <m.div {...fadeUp}>
              <Card className="border-transparent bg-gradient-to-b from-background/90 to-muted/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    How We Work
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <p>
                    We prioritize clear contribution guides, issues labeled for newcomers, and
                    mentorship. Small, frequent PRs keep the momentum.
                  </p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li><span className="font-medium">PRs:</span> small & focused</li>
                    <li><span className="font-medium">Issues:</span> labeled by difficulty & impact</li>
                    <li><span className="font-medium">Docs:</span> MDX tutorials, playbooks, and examples</li>
                  </ul>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Button asChild size="sm">
                      <Link href="/projects">Find an Issue</Link>
                    </Button>
                    <Button asChild size="sm" variant="outline">
                      <Link href="/blog">Read Guides</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </m.div>
          </div>
        </section>

        {/* Timeline */}
        <section className="relative mx-auto max-w-6xl px-6 py-10">
          <m.div {...fadeUp}>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Our Journey</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A quick look at key milestones and what’s next.
            </p>
          </m.div>

          <m.ol
            className="mt-6 space-y-6 border-l pl-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            {[
              {
                date: "2025 Q1",
                title: "SomDevz founded",
                desc: "Seeded the initial projects and community guidelines.",
                icon: GitBranch,
              },
              {
                date: "2025 Q2",
                title: "First community sprint",
                desc: "Mentored newcomers and shipped good-first-issues.",
                icon: GitPullRequest,
              },
              {
                date: "2025 Q3",
                title: "Events & partnerships",
                desc: "Hosted meetups and aligned with regional partners.",
                icon: Users2,
              },
            ].map(({ date, title, desc, icon: Icon }) => (
              <m.li key={title} className="relative" variants={fadeUp}>
                <div className="absolute -left-[30px] top-0 flex h-6 w-6 items-center justify-center rounded-full border bg-background">
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="rounded-2xl border bg-background/60 p-4 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold">{title}</h3>
                    <span className="text-xs text-muted-foreground">{date}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                </div>
              </m.li>
            ))}
          </m.ol>
        </section>

        {/* Maintainers */}
        <section className="relative mx-auto max-w-6xl px-6 py-10">
          <m.div {...fadeUp}>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Maintainers
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A tiny core team stewards the project—with big help from contributors.
            </p>
          </m.div>

          <m.div
            className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            {maintainers.map((mtn) => (
              <m.div key={mtn.name} variants={fadeUp}>
                <Card className="border-transparent bg-gradient-to-b from-background/90 to-muted/50 backdrop-blur">
                  <CardContent className="flex items-center gap-4 p-4">
                    <img
                      src={mtn.avatar}
                      alt={mtn.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-2xl border object-cover"
                    />
                    <div>
                      <div className="text-sm font-semibold">{mtn.name}</div>
                      <div className="text-xs text-muted-foreground">{mtn.role}</div>
                      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" /> {mtn.location}
                        <span aria-hidden>·</span>
                        <Link
                          href={mtn.github}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          GitHub <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </m.div>
            ))}
          </m.div>
        </section>

        {/* Partners */}
        <section className="relative mx-auto max-w-6xl px-6 py-10">
          <m.div {...fadeUp}>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Partners & Supporters
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Organizations helping us grow open-source in the Somali community.
            </p>
          </m.div>

          <m.div
            className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
          >
            {partners.map((p) => (
              <m.div key={p.name} variants={fadeUp}>
                <Link
                  href={p.href}
                  className="flex h-20 items-center justify-center rounded-2xl border bg-background/60 text-sm text-muted-foreground backdrop-blur transition hover:shadow-sm"
                >
                  {p.logoText}
                </Link>
              </m.div>
            ))}
          </m.div>
        </section>

        {/* Contact / CTA */}
        <section className="relative mx-auto max-w-6xl px-6 pb-24">
          <m.div
            className="overflow-hidden rounded-2xl border bg-gradient-to-r from-background/90 to-muted/50 p-6 text-center backdrop-blur md:p-10"
            {...fadeUp}
          >
            <h3 className="text-2xl font-semibold md:text-3xl">
              Want to collaborate or sponsor SomDevz?
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
              We’re looking for partners, mentors, and maintainers to expand our impact.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg">
                <Link href="/projects">Browse Projects</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href={`mailto:${founder.email}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Us
                </Link>
              </Button>
            </div>
          </m.div>
        </section>
      </div>
    </LazyMotion>
  );
}
