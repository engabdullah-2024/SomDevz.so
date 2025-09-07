// app/members/page.tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LazyMotion, m, domAnimation, useReducedMotion } from "framer-motion";
import {
  Github,
  MapPin,
  Globe,
  Star,
  Search,
  Users2,
  Code2,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// --- Mock data (replace with API later) ---
type Member = {
  id: string;
  name: string;
  role: string;
  skills: string[];
  location: string;
  github: string;
  avatar: string;
  badges?: ("Mentor" | "Maintainer" | "First PR")[];
};

const MEMBERS: Member[] = [
  {
    id: "1",
    name: "Ayaan Abdullahi",
    role: "Frontend Engineer",
    skills: ["TypeScript", "React", "Next.js", "Tailwind"],
    location: "Hargeisa, SO",
    github: "https://github.com/ayaan",
    avatar: "https://avatars.githubusercontent.com/u/9919?v=4",
    badges: ["Maintainer"],
  },
  {
    id: "2",
    name: "Mohamed Ali",
    role: "Full-Stack Developer",
    skills: ["Node.js", "PostgreSQL", "tRPC", "Docker"],
    location: "Mogadishu, SO",
    github: "https://github.com/mali",
    avatar: "https://avatars.githubusercontent.com/u/583231?v=4",
    badges: ["Mentor"],
  },
  {
    id: "3",
    name: "Ifrah Warsame",
    role: "Developer Experience",
    skills: ["Docs", "MDX", "CI/CD", "Playwright"],
    location: "Nairobi, KE",
    github: "https://github.com/ifrah",
    avatar: "https://avatars.githubusercontent.com/u/139426?v=4",
    badges: ["First PR"],
  },
  {
    id: "4",
    name: "Hassan Abdikarim",
    role: "Mobile Developer",
    skills: ["Flutter", "Dart", "Firebase"],
    location: "Garowe, SO",
    github: "https://github.com/hassan",
    avatar: "https://avatars.githubusercontent.com/u/23617963?v=4",
  },
  {
    id: "5",
    name: "Maryan Jama",
    role: "Data Engineer",
    skills: ["Python", "Airflow", "DBT", "Spark"],
    location: "Bosaso, SO",
    github: "https://github.com/maryan",
    avatar: "https://avatars.githubusercontent.com/u/1024025?v=4",
  },
  {
    id: "6",
    name: "Abdiqani Noor",
    role: "Backend Engineer",
    skills: ["Go", "gRPC", "PostgreSQL", "Kubernetes"],
    location: "Baidoa, SO",
    github: "https://github.com/abdiqani",
    avatar: "https://avatars.githubusercontent.com/u/30082422?v=4",
    badges: ["Maintainer"],
  },
];

// --- Small presentational helpers ---
function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium text-muted-foreground">
      {children}
    </span>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2.5 py-1 text-xs text-muted-foreground">
      {children}
    </span>
  );
}

export default function MembersPage() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };

  const stagger = {
    animate: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 } },
  };

  // --- Filters / search state ---
  const [q, setQ] = useState("");
  const [skill, setSkill] = useState<string>("all");
  const [location, setLocation] = useState<string>("all");
  const [badge, setBadge] = useState<string>("all");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const allSkills = useMemo(
    () =>
      Array.from(new Set(MEMBERS.flatMap((m) => m.skills))).sort((a, b) =>
        a.localeCompare(b),
      ),
    []
  );
  const allLocations = useMemo(
    () =>
      Array.from(new Set(MEMBERS.map((m) => m.location))).sort((a, b) =>
        a.localeCompare(b),
      ),
    []
  );
  const allBadges = ["Mentor", "Maintainer", "First PR"] as const;

  const filtered = useMemo(() => {
    return MEMBERS.filter((m) => {
      const matchesText =
        !q ||
        m.name.toLowerCase().includes(q.toLowerCase()) ||
        m.role.toLowerCase().includes(q.toLowerCase()) ||
        m.skills.some((s) => s.toLowerCase().includes(q.toLowerCase()));
      const matchesSkill = skill === "all" || m.skills.includes(skill);
      const matchesLocation = location === "all" || m.location === location;
      const matchesBadge =
        badge === "all" || (m.badges ?? []).includes(badge as any);
      return matchesText && matchesSkill && matchesLocation && matchesBadge;
    });
  }, [q, skill, location, badge]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  // Reset to page 1 when filters/search change
  const onFilterChange = (fn: () => void) => {
    fn();
    setPage(1);
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="relative min-h-screen bg-background">
        {/* Background glows */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[-12%] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.primary.DEFAULT)_0%,transparent_60%)] opacity-15 blur-3xl" />
          <div className="absolute right-[-12%] bottom-[-12%] h-[26rem] w-[26rem] rounded-full bg-[conic-gradient(at_top_left,theme(colors.muted.DEFAULT),transparent,theme(colors.primary.DEFAULT))] opacity-25 blur-3xl" />
        </div>

        {/* Header */}
        <section className="relative mx-auto max-w-6xl px-6 pt-24 pb-6">
          <m.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs/5 text-muted-foreground backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <Users2 className="h-3.5 w-3.5" />
              Community Members
            </span>
          </m.div>

          <m.h1
            className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.05 }}
          >
            Meet the builders
          </m.h1>

          <m.p
            className="mt-4 max-w-2xl text-pretty text-muted-foreground md:text-lg"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.12 }}
          >
            Discover Somali developers across roles and skills. Filter by stack,
            location, and badges to find collaborators and mentors.
          </m.p>
        </section>

        {/* Filters */}
        <section className="relative mx-auto max-w-6xl px-6 pb-6">
          <m.div
            className="flex flex-col gap-3 rounded-2xl border bg-background/60 p-4 backdrop-blur md:flex-row md:items-center md:gap-4"
            {...fadeUp}
          >
            {/* Search */}
            <div className="flex flex-1 items-center rounded-xl border bg-background px-3">
              <Search className="mr-2 h-4 w-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => onFilterChange(() => setQ(e.target.value))}
                placeholder="Search name, role, or skill…"
                className="h-10 w-full bg-transparent text-sm outline-none"
                aria-label="Search members"
              />
            </div>

            {/* Skill */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-3 md:w-auto">
              <select
                aria-label="Filter by skill"
                value={skill}
                onChange={(e) => onFilterChange(() => setSkill(e.target.value))}
                className="h-10 rounded-xl border bg-background px-3 text-sm"
              >
                <option value="all">All skills</option>
                {allSkills.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              {/* Location */}
              <select
                aria-label="Filter by location"
                value={location}
                onChange={(e) =>
                  onFilterChange(() => setLocation(e.target.value))
                }
                className="h-10 rounded-xl border bg-background px-3 text-sm"
              >
                <option value="all">All locations</option>
                {allLocations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>

              {/* Badge */}
              <select
                aria-label="Filter by badge"
                value={badge}
                onChange={(e) => onFilterChange(() => setBadge(e.target.value))}
                className="h-10 rounded-xl border bg-background px-3 text-sm"
              >
                <option value="all">All badges</option>
                {allBadges.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </m.div>
        </section>

        {/* Grid */}
        <section className="relative mx-auto max-w-6xl px-6 pb-10">
          <m.div
            className="grid gap-6 sm:grid-cols-2 md:grid-cols-3"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
          >
            {pageItems.map((member) => (
              <m.div key={member.id} variants={fadeUp}>
                <Card className="group border-transparent bg-gradient-to-b from-background/90 to-muted/50 shadow-sm backdrop-blur transition hover:shadow-md">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-2xl border object-cover"
                    />
                    <div>
                      <CardTitle className="text-base">{member.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {member.role}
                      </p>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* badges / meta */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {member.badges?.includes("Maintainer") && (
                        <Badge>
                          <Award className="mr-1 h-3.5 w-3.5" />
                          Maintainer
                        </Badge>
                      )}
                      {member.badges?.includes("Mentor") && (
                        <Badge>
                          <Star className="mr-1 h-3.5 w-3.5" />
                          Mentor
                        </Badge>
                      )}
                      {member.badges?.includes("First PR") && (
                        <Badge>
                          <Code2 className="mr-1 h-3.5 w-3.5" />
                          First&nbsp;PR
                        </Badge>
                      )}
                      <Badge>
                        <MapPin className="mr-1 h-3.5 w-3.5" />
                        {member.location}
                      </Badge>
                    </div>

                    {/* skills */}
                    <div className="flex flex-wrap gap-1.5">
                      {member.skills.map((s) => (
                        <Pill key={s}>{s}</Pill>
                      ))}
                    </div>

                    {/* actions */}
                    <div className="flex items-center justify-between">
                      <Link
                        href={member.github}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:underline"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </Link>

                      <Button asChild size="sm">
                        <Link href={`/members/${member.id}`}>View profile</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </m.div>
            ))}
          </m.div>

          {/* Empty state */}
          {pageItems.length === 0 && (
            <m.div
              className="mt-16 rounded-2xl border bg-background/60 p-10 text-center text-sm text-muted-foreground backdrop-blur"
              {...fadeUp}
            >
              No members match your filters. Try clearing filters or searching a
              different skill.
            </m.div>
          )}
        </section>

        {/* Pagination */}
        <section className="relative mx-auto max-w-6xl px-6 pb-24">
          <div className="flex items-center justify-between rounded-2xl border bg-background/60 p-3 backdrop-blur">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Globe className="h-4 w-4" />
              Showing{" "}
              <span className="font-medium text-foreground">
                {pageItems.length}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {filtered.length}
              </span>{" "}
              members
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="rounded-xl"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="min-w-[6ch] text-center text-sm">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="rounded-xl"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </LazyMotion>
  );
}
