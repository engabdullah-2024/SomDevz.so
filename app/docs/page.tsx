// app/docs/page.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { LazyMotion, m, domAnimation, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Search,
  Sparkles,
  ChevronRight,
  Info,
  CheckCircle2,
  AlertCircle,
  FileCode2,
  FileText,
  FolderGit2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// --- Locale helper (works with your LocaleSwitcher: /en/* or /so/*) ---
type Locale = "en" | "so";
function useLocale(): Locale {
  const pathname = usePathname() || "/";
  const seg = pathname.split("/")[1];
  return seg === "so" ? "so" : "en";
}

// --- Tiny MDX-like helpers (inline, no deps) ---
function Callout({
  tone = "info",
  children,
  title,
}: {
  tone?: "info" | "success" | "warn";
  title?: string;
  children: React.ReactNode;
}) {
  const Icon =
    tone === "success" ? CheckCircle2 : tone === "warn" ? AlertCircle : Info;
  return (
    <div
      className={[
        "rounded-2xl border p-4 text-sm backdrop-blur",
        tone === "success"
          ? "border-emerald-300/30 bg-emerald-500/5"
          : tone === "warn"
          ? "border-amber-300/30 bg-amber-500/5"
          : "border-primary/20 bg-primary/5",
      ].join(" ")}
    >
      <div className="flex gap-2">
        <Icon className="mt-0.5 h-4 w-4" />
        <div>
          {title ? <div className="font-medium">{title}</div> : null}
          <div className="mt-1 text-muted-foreground">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <pre className="relative max-w-full overflow-x-auto rounded-2xl border bg-background/60 p-4 text-xs leading-6 backdrop-blur">
      <code>{children}</code>
    </pre>
  );
}

// --- Copy for both locales ---
const COPY = {
  en: {
    badge: "Documentation",
    title: "Build with SomDevz",
    subtitle:
      "Guides, playbooks, and examples to help you contribute faster and ship better open-source.",
    searchPh: "Search guides, topics, keywords…",
    sections: [
      {
        key: "getting-started",
        title: "Getting started",
        icon: BookOpen,
        links: [
          { label: "Introduction", href: "#intro" },
          { label: "Project structure", href: "#structure" },
          { label: "Contributing", href: "#contributing" },
        ],
      },
      {
        key: "frontend",
        title: "Frontend & UI",
        icon: FileCode2,
        links: [
          { label: "Next.js & RSC", href: "#next" },
          { label: "shadcn/ui & a11y", href: "#shadcn" },
          { label: "Animation guidelines", href: "#motion" },
        ],
      },
      {
        key: "community",
        title: "Community",
        icon: FolderGit2,
        links: [
          { label: "Code of Conduct", href: "#coc" },
          { label: "Issue labels", href: "#labels" },
          { label: "Release process", href: "#release" },
        ],
      },
    ],
    content: {
      intro: {
        heading: "Introduction",
        body: (
          <>
            <p>
              SomDevz is a community hub for Somali developers. This documentation
              shows you how to set up, contribute, and follow best practices.
            </p>
            <Callout title="Tip">
              Prefer small, focused pull requests with clear descriptions.
            </Callout>
          </>
        ),
      },
      structure: {
        heading: "Project structure",
        body: (
          <>
            <p>
              We use a modern Next.js 15 setup with TypeScript, Tailwind, and shadcn/ui.
              Keep server components by default and opt into client components only when
              needed.
            </p>
            <Code>{`apps/web
└─ app/              # App Router
   ├─ (marketing)/   # Marketing routes
   ├─ (app)/         # App-specific routes
   ├─ api/           # Server actions & API routes
└─ components/       # UI primitives & site components
└─ lib/              # Utils, hooks, config
`}</Code>
          </>
        ),
      },
      contributing: {
        heading: "Contributing",
        body: (
          <>
            <p>
              Read the contribution guide, pick a{" "}
              <span className="font-medium">good first issue</span>, and open a PR.
            </p>
            <ul className="ml-5 list-disc text-muted-foreground">
              <li>Follow Conventional Commits</li>
              <li>Lint, typecheck, and run tests before opening a PR</li>
              <li>Be kind and helpful in reviews</li>
            </ul>
          </>
        ),
      },
      next: {
        heading: "Next.js & RSC",
        body: (
          <>
            <p>
              Prefer RSC and keep client state minimal. Use server actions where it makes
              sense and stream UI for better UX.
            </p>
            <Code>{`// Example: server component by default
export default async function Page() {
  const data = await getData();
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}`}</Code>
          </>
        ),
      },
      shadcn: {
        heading: "shadcn/ui & Accessibility",
        body: (
          <>
            <p>
              Use shadcn primitives and maintain WCAG AA contrast. Ensure focus rings are
              visible and keyboard navigation works throughout.
            </p>
            <Callout tone="success" title="A11y wins">
              Prefer semantic elements, landmarks, and ARIA labels where appropriate.
            </Callout>
          </>
        ),
      },
      motion: {
        heading: "Animation guidelines",
        body: (
          <>
            <p>
              Use subtle motion with Framer Motion, respecting{" "}
              <code>prefers-reduced-motion</code>. Keep durations short and ease curves
              gentle.
            </p>
          </>
        ),
      },
      coc: {
        heading: "Code of Conduct",
        body: (
          <>
            <p>
              We are committed to a welcoming and inclusive community. Read the Code of
              Conduct and report issues respectfully.
            </p>
          </>
        ),
      },
      labels: {
        heading: "Issue labels",
        body: (
          <>
            <p>
              Issues are labeled by type and difficulty. Start with{" "}
              <span className="font-medium">good first issue</span> if you’re new.
            </p>
          </>
        ),
      },
      release: {
        heading: "Release process",
        body: (
          <>
            <p>
              We ship small and often. Automate checks in CI and keep changelogs crisp.
            </p>
          </>
        ),
      },
    },
    ctas: {
      browse: "Browse guides",
      contribute: "Contribution guide",
    },
  },
  so: {
    badge: "Dukumentiyo",
    title: "Ku dhis SomDevz",
    subtitle:
      "Hagayaal, ciyaar-yaal, iyo tusaalooyin kaa caawinaya inaad si dhakhso leh u wax-ku-biiriso oo u soo rarato tayada furan.",
    searchPh: "Raadi hagayaal, mowduucyo, erayo furaha…",
    sections: [
      {
        key: "getting-started",
        title: "Bilowga",
        icon: BookOpen,
        links: [
          { label: "Hordhac", href: "#intro" },
          { label: "Qaab-dhismeedka mashruuca", href: "#structure" },
          { label: "Wax-ku-biirin", href: "#contributing" },
        ],
      },
      {
        key: "frontend",
        title: "Hore-dhis & UI",
        icon: FileCode2,
        links: [
          { label: "Next.js & RSC", href: "#next" },
          { label: "shadcn/ui & helitaan", href: "#shadcn" },
          { label: "Hagaha animation-ka", href: "#motion" },
        ],
      },
      {
        key: "community",
        title: "Bulshada",
        icon: FolderGit2,
        links: [
          { label: "Xeerka Anshaxa", href: "#coc" },
          { label: "Calaamadaha issues-ka", href: "#labels" },
          { label: "Habka sii-daynta", href: "#release" },
        ],
      },
    ],
    content: {
      intro: {
        heading: "Hordhac",
        body: (
          <>
            <p>
              SomDevz waa xarun bulsho oo loogu talagalay horumariyeyaasha
              Soomaaliyeed. Dukumentigani wuxuu ku hagayaa dejinta, wax-ku-biirinta,
              iyo hababka ugu fiican.
            </p>
            <Callout title="Talo">
              Dooro PR-yo yaryar oo diiradda saaraya hal wax iyo sharaxaad cad.
            </Callout>
          </>
        ),
      },
      structure: {
        heading: "Qaab-dhismeedka mashruuca",
        body: (
          <>
            <p>
              Waxaan isticmaalnaa Next.js 15, TypeScript, Tailwind, iyo shadcn/ui.
              Adeegso server components marka hore; client components oo keliya marka loo baahdo.
            </p>
            <Code>{`apps/web
└─ app/              # App Router
   ├─ (marketing)/   # Bogagga suuq-geynta
   ├─ (app)/         # Bogagga app-ka
   ├─ api/           # Server actions & API
└─ components/       # Qaybaha UI & site
└─ lib/              # Utils, hooks, config
`}</Code>
          </>
        ),
      },
      contributing: {
        heading: "Wax-ku-biirin",
        body: (
          <>
            <p>
              Akhri hagaha wax-ku-biirinta, ka bilow{" "}
              <span className="font-medium">good first issue</span>, kadibna fur PR.
            </p>
            <ul className="ml-5 list-disc text-muted-foreground">
              <li>Raac Conventional Commits</li>
              <li>Lint, typecheck, iyo tests ka hor PR</li>
              <li>Noqo mid deggan oo ixtiraam leh dib-u-eegista</li>
            </ul>
          </>
        ),
      },
      next: {
        heading: "Next.js & RSC",
        body: (
          <>
            <p>
              Mudnaanta sii RSC, oo yaree state-ka client-ka. Adeegso server actions
              halka ay ku habboon yihiin.
            </p>
          </>
        ),
      },
      shadcn: {
        heading: "shadcn/ui & Helitaan",
        body: (
          <>
            <p>
              Adeegso shadcn primitives, xaqiiji ka-soo-bixidda AA, iyo marin-u-helid
              keyboard ah.
            </p>
            <Callout tone="success" title="Guulo A11y">
              Adeegso curiyayaal semantic ah, landmarks, iyo ARIA marka loo baahdo.
            </Callout>
          </>
        ),
      },
      motion: {
        heading: "Hagaha animation-ka",
        body: (
          <>
            <p>
              Isticmaal dhaqdhaqaaqyo deggan oo ixtiraama{" "}
              <code>prefers-reduced-motion</code>. Mudnaanta sii gaaban iyo jilicsan.
            </p>
          </>
        ),
      },
      coc: {
        heading: "Xeerka Anshaxa",
        body: (
          <>
            <p>
              Waxaan u heellanahay bulsho soo-dhawayn leh. Akhri Xeerka Anshaxa oo warbixi si xushmad leh.
            </p>
          </>
        ),
      },
      labels: {
        heading: "Calaamadaha issues-ka",
        body: (
          <>
            <p>
              Issues-ka waxaa loo calaamadeeyaa nooc iyo adkaansho. Bilow{" "}
              <span className="font-medium">good first issue</span> haddii aad cusub tahay.
            </p>
          </>
        ),
      },
      release: {
        heading: "Habka sii-daynta",
        body: (
          <>
            <p>
              Waxaan soo-daaynaa joogto ah. Ku tiirsanow CI iyo changelogyo gaagaaban.
            </p>
          </>
        ),
      },
    },
    ctas: {
      browse: "Daawo hagayaasha",
      contribute: "Hagaha wax-ku-biirinta",
    },
  },
} as const;

// --- Page ---
export default function DocsPage() {
  const locale = useLocale();
  const t = COPY[locale];
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };
  const stagger = {
    animate: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 } },
  };

  const [q, setQ] = useState("");

  // Flatten content for simple client-side search
  const results = useMemo(() => {
    const entries = Object.entries(t.content) as [string, { heading: string; body: React.ReactNode }][];
    if (!q) return entries;
    const needle = q.toLowerCase();
    return entries.filter(([key, val]) => {
      return (
        key.toLowerCase().includes(needle) ||
        val.heading.toLowerCase().includes(needle)
      );
    });
  }, [q, t.content]);

  return (
    <LazyMotion features={domAnimation}>
      <div className="relative min-h-screen bg-background">
        {/* BG glows */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[-12%] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.primary.DEFAULT)_0%,transparent_60%)] opacity-15 blur-3xl" />
          <div className="absolute right-[-12%] bottom-[-12%] h-[26rem] w-[26rem] rounded-full bg-[conic-gradient(at_top_left,theme(colors.muted.DEFAULT),transparent,theme(colors.primary.DEFAULT))] opacity-25 blur-3xl" />
        </div>

        {/* Hero */}
        <section className="relative mx-auto max-w-6xl px-6 pt-24 pb-6">
          <m.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs/5 text-muted-foreground backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <Sparkles className="h-3.5 w-3.5" />
              {t.badge}
            </span>
          </m.div>

          <m.h1
            className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.05 }}
          >
            {t.title}
          </m.h1>

          <m.p
            className="mt-4 max-w-3xl text-pretty text-muted-foreground md:text-lg"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.12 }}
          >
            {t.subtitle}
          </m.p>
        </section>

        {/* Search + quick sections */}
        <section className="relative mx-auto max-w-6xl px-6 pb-8">
          <m.div className="grid gap-6 md:grid-cols-[1fr_320px]" {...fadeUp}>
            {/* Main column */}
            <div className="space-y-6">
              {/* Search */}
              <div className="flex items-center rounded-2xl border bg-background/60 px-3 backdrop-blur">
                <Search className="mr-2 h-4 w-4 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t.searchPh}
                  aria-label="Search docs"
                  className="h-11 w-full bg-transparent text-sm outline-none"
                />
              </div>

              {/* Results */}
              <m.div
                className="space-y-6"
                variants={stagger}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, amount: 0.15 }}
              >
                {results.map(([key, val]) => (
                  <m.article key={key} id={key} className="scroll-mt-24" variants={fadeUp}>
                    <Card className="border-transparent bg-gradient-to-b from-background/90 to-muted/50 shadow-sm backdrop-blur">
                      <CardHeader className="flex items-center justify-between gap-4 md:flex-row md:items-center">
                        <CardTitle className="text-lg">{val.heading}</CardTitle>
                        <Link
                          href={`#${key}`}
                          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:underline"
                        >
                          #{key} <ChevronRight className="h-3.5 w-3.5" />
                        </Link>
                      </CardHeader>
                      <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                        {val.body}
                      </CardContent>
                    </Card>
                  </m.article>
                ))}

                {results.length === 0 && (
                  <m.div className="rounded-2xl border bg-background/60 p-10 text-center text-sm text-muted-foreground backdrop-blur" {...fadeUp}>
                    No results. Try a different search.
                  </m.div>
                )}
              </m.div>
            </div>

            {/* Sidebar */}
            <aside className="sticky top-20 h-fit">
              <div className="rounded-2xl border bg-background/60 p-4 backdrop-blur">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                  <div className="text-sm font-semibold">Sections</div>
                </div>
                <Separator className="my-3" />
                <nav className="space-y-4">
                  {t.sections.map((sec) => {
                    const Icon = sec.icon;
                    return (
                      <div key={sec.key}>
                        <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase text-muted-foreground">
                          <Icon className="h-3.5 w-3.5" />
                          {sec.title}
                        </div>
                        <ul className="space-y-1">
                          {sec.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                className="inline-flex items-center gap-2 rounded-xl px-2 py-1 text-sm text-muted-foreground hover:text-foreground"
                              >
                                <FileText className="h-3.5 w-3.5 opacity-70" />
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </nav>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <Button asChild className="w-full rounded-xl">
                    <Link href="/blog">{t.ctas.browse}</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full rounded-xl">
                    <Link href="/about#coc">{t.ctas.contribute}</Link>
                  </Button>
                </div>
              </div>
            </aside>
          </m.div>
        </section>
      </div>
    </LazyMotion>
  );
}
