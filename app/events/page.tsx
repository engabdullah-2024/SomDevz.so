// app/events/page.tsx
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LazyMotion, m, domAnimation, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  CalendarRange,
  Clock,
  MapPin,
  Video,
  Ticket,
  Download,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

// ---- Types & Mock Data ----
type EventType = "Meetup" | "Workshop" | "Livestream" | "Hackathon";

type EventItem = {
  id: string;
  title: string;
  type: EventType;
  date: string; // ISO start (local)
  end?: string; // ISO end (local)
  location: string;
  address?: string;
  mapEmbed?: string; // optional Google Maps embed url
  livestreamUrl?: string;
  description: string;
  tags: string[];
};

const EVENTS: EventItem[] = [
  {
    id: "e1",
    title: "SomDevz Community Meetup – Mogadishu",
    type: "Meetup",
    date: "2025-09-20T16:00:00",
    end: "2025-09-20T18:00:00",
    location: "Mogadishu, SO",
    address: "KM4, Mogadishu",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.824!2d45.318!3d2.046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2sMogadishu!5e0!3m2!1sen!2sso!4v0000000000",
    description:
      "Meet fellow Somali developers, share what you’re building, and find collaborators for open-source projects.",
    tags: ["networking", "community"],
  },
  {
    id: "e2",
    title: "Intro to Next.js 15 & shadcn/ui (Hands-on)",
    type: "Workshop",
    date: "2025-10-05T10:00:00",
    end: "2025-10-05T13:00:00",
    location: "Hargeisa, SO",
    address: "Tech Hub, Hargeisa",
    description:
      "A practical workshop: App Router patterns, RSC-first mindset, and production-grade UI with shadcn/ui.",
    tags: ["nextjs", "frontend"],
  },
  {
    id: "e3",
    title: "SomDevz Livestream: OSS Roadmap Q4",
    type: "Livestream",
    date: "2025-10-15T18:00:00",
    end: "2025-10-15T19:30:00",
    location: "Online",
    livestreamUrl: "https://youtube.com/@somdevz",
    description:
      "Join maintainers to discuss the Q4 roadmap, contributor experience, and upcoming sprints.",
    tags: ["roadmap", "contributors"],
  },
  {
    id: "e4",
    title: "Open Source Hackathon — Ship in 24h",
    type: "Hackathon",
    date: "2025-11-08T09:00:00",
    end: "2025-11-09T09:00:00",
    location: "Nairobi, KE",
    address: "iHub, Nairobi",
    description:
      "Build impactful features and fix issues across SomDevz projects. Teams, mentors, and prizes!",
    tags: ["hackathon", "open-source"],
  },
  {
    id: "e0",
    title: "SomDevz Sprint Review — Q3",
    type: "Meetup",
    date: "2025-08-10T17:00:00",
    end: "2025-08-10T18:00:00",
    location: "Online",
    livestreamUrl: "https://youtube.com/@somdevz",
    description:
      "Recap wins from Q3: first PRs, new maintainers, and highlight community projects.",
    tags: ["review", "community"],
  },
];

// ---- Utilities ----
const formatDay = (d: Date) =>
  d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
const formatTime = (d: Date) =>
  d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

function isPast(e: EventItem) {
  const end = e.end ? new Date(e.end) : new Date(e.date);
  return end.getTime() < Date.now();
}

// Build a simple ICS file and trigger download
function downloadICS(e: EventItem) {
  const dt = new Date(e.date);
  const ed = e.end ? new Date(e.end) : new Date(dt.getTime() + 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  const toICS = (d: Date) =>
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
      d.getUTCHours()
    )}${pad(d.getUTCMinutes())}00Z`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//SomDevz//Events//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${e.id}@somdevz.dev`,
    `DTSTAMP:${toICS(new Date())}`,
    `DTSTART:${toICS(dt)}`,
    `DTEND:${toICS(ed)}`,
    `SUMMARY:${e.title.replace(/\n/g, " ")}`,
    `DESCRIPTION:${e.description.replace(/\n/g, " ")}`,
    `LOCATION:${(e.address ?? e.location).replace(/\n/g, " ")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.title.replace(/\s+/g, "_")}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

// ---- Page ----
export default function EventsPage() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 18 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  };
  const stagger = {
    animate: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 } },
  };

  // Filters / view state
  const [view, setView] = useState<"list" | "calendar">("list");
  const [show, setShow] = useState<"upcoming" | "past">("upcoming");
  const [q, setQ] = useState("");
  const [where, setWhere] = useState("all");
  const [type, setType] = useState<EventType | "all">("all");

  const locations = useMemo(
    () => Array.from(new Set(EVENTS.map((e) => e.location))).sort((a, b) => a.localeCompare(b)),
    []
  );
  const types: (EventType | "all")[] = ["all", "Meetup", "Workshop", "Livestream", "Hackathon"];

  const filtered = useMemo(() => {
    return EVENTS.filter((e) => {
      const matchesShow = show === "upcoming" ? !isPast(e) : isPast(e);
      const matchesType = type === "all" || e.type === type;
      const matchesLoc = where === "all" || e.location === where;
      const matchesQ =
        !q ||
        e.title.toLowerCase().includes(q.toLowerCase()) ||
        e.description.toLowerCase().includes(q.toLowerCase()) ||
        e.tags.some((t) => t.toLowerCase().includes(q.toLowerCase()));
      return matchesShow && matchesType && matchesLoc && matchesQ;
    }).sort((a, b) => +new Date(a.date) - +new Date(b.date));
  }, [show, type, where, q]);

  // ---- Calendar skeleton (month grid with dots) ----
  const [monthOffset, setMonthOffset] = useState(0);
  const base = new Date();
  const month = new Date(base.getFullYear(), base.getMonth() + monthOffset, 1);
  const monthName = month.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  const firstDayIdx = new Date(month.getFullYear(), month.getMonth(), 1).getDay(); // 0-6
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();

  const eventsByDay = useMemo(() => {
    const map = new Map<number, EventItem[]>();
    filtered.forEach((e) => {
      const d = new Date(e.date);
      if (d.getMonth() === month.getMonth() && d.getFullYear() === month.getFullYear()) {
        const day = d.getDate();
        map.set(day, [...(map.get(day) ?? []), e]);
      }
    });
    return map;
  }, [filtered, month]);

  return (
    <LazyMotion features={domAnimation}>
      <div className="relative min-h-screen bg-background">
        {/* Background glows */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[-12%] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,theme(colors.primary.DEFAULT)_0%,transparent_60%)] opacity-15 blur-3xl" />
          <div className="absolute right-[-12%] bottom-[-12%] h-[26rem] w-[26rem] rounded-full bg-[conic-gradient(at_top_left,theme(colors.muted.DEFAULT),transparent,theme(colors.primary.DEFAULT))] opacity-25 blur-3xl" />
        </div>

        {/* Hero */}
        <section className="relative mx-auto max-w-6xl px-6 pt-24 pb-6">
          <m.div {...fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs/5 text-muted-foreground backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <CalendarRange className="h-3.5 w-3.5" />
              Events
            </span>
          </m.div>

          <m.h1
            className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.05 }}
          >
            Learn, connect, and build together
          </m.h1>

          <m.p
            className="mt-4 max-w-2xl text-pretty text-muted-foreground md:text-lg"
            {...fadeUp}
            transition={{ ...(fadeUp as any).animate?.transition, delay: 0.12 }}
          >
            Meetups, workshops, hackathons, and livestreams across the Somali tech community.
          </m.p>
        </section>

        {/* Controls */}
        <section className="relative mx-auto max-w-6xl px-6 pb-6">
          <m.div className="grid gap-3 md:grid-cols-[1fr_auto_auto_auto] md:items-center" {...fadeUp}>
            {/* Search */}
            <div className="flex items-center rounded-xl border bg-background px-3">
              <Search className="mr-2 h-4 w-4 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search title, tag, or description…"
                className="h-10 w-full bg-transparent text-sm outline-none"
                aria-label="Search events"
              />
            </div>

            {/* Show */}
            <div className="flex overflow-hidden rounded-xl border">
              {(["upcoming", "past"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setShow(s)}
                  className={`px-3 py-2 text-sm ${show === s ? "bg-muted" : ""}`}
                  aria-pressed={show === s}
                >
                  {s === "upcoming" ? "Upcoming" : "Past"}
                </button>
              ))}
            </div>

            {/* Location */}
            <select
              aria-label="Filter by location"
              value={where}
              onChange={(e) => setWhere(e.target.value)}
              className="h-10 rounded-xl border bg-background px-3 text-sm"
            >
              <option value="all">All locations</option>
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>

            {/* Type */}
            <select
              aria-label="Filter by type"
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="h-10 rounded-xl border bg-background px-3 text-sm"
            >
              {types.map((t) => (
                <option key={t} value={t}>
                  {t === "all" ? "All types" : t}
                </option>
              ))}
            </select>
          </m.div>

          {/* view switch */}
          <m.div className="mt-3 flex items-center justify-between" {...fadeUp}>
            <div className="text-sm text-muted-foreground">
              Showing <span className="text-foreground font-medium">{filtered.length}</span> event
              {filtered.length === 1 ? "" : "s"}
            </div>
            <div className="inline-flex overflow-hidden rounded-xl border">
              {(["list", "calendar"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-3 py-2 text-sm ${view === v ? "bg-muted" : ""}`}
                  aria-pressed={view === v}
                >
                  {v === "list" ? "List view" : "Calendar"}
                </button>
              ))}
            </div>
          </m.div>
        </section>

        {/* List view */}
        {view === "list" && (
          <section className="relative mx-auto max-w-6xl px-6 pb-24">
            <m.div
              className="grid gap-6 md:grid-cols-2"
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.15 }}
            >
              {filtered.map((e) => (
                <m.div key={e.id} variants={fadeUp}>
                  <EventCard e={e} />
                </m.div>
              ))}
            </m.div>

            {filtered.length === 0 && (
              <m.div
                className="mt-16 rounded-2xl border bg-background/60 p-10 text-center text-sm text-muted-foreground backdrop-blur"
                {...fadeUp}
              >
                No events match your filters.
              </m.div>
            )}
          </section>
        )}

        {/* Calendar view */}
        {view === "calendar" && (
          <section className="relative mx-auto max-w-6xl px-6 pb-24">
            <m.div className="rounded-2xl border bg-background/60 p-4 backdrop-blur" {...fadeUp}>
              <div className="mb-3 flex items-center justify-between">
                <div className="text-sm font-medium">{monthName}</div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-xl"
                    onClick={() => setMonthOffset((n) => n - 1)}
                    aria-label="Previous month"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-xl"
                    onClick={() => setMonthOffset((n) => n + 1)}
                    aria-label="Next month"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Separator />
              <div className="mt-4 grid grid-cols-7 gap-2 text-center text-xs text-muted-foreground">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="py-1">{d}</div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-2">
                {Array.from({ length: firstDayIdx }).map((_, i) => (
                  <div key={`pad-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const list = eventsByDay.get(day) ?? [];
                  return (
                    <div
                      key={day}
                      className="rounded-2xl border bg-background/60 p-2 text-sm backdrop-blur"
                    >
                      <div className="mb-1 text-right text-xs text-muted-foreground">{day}</div>
                      <div className="flex flex-col gap-1">
                        {list.slice(0, 3).map((e) => (
                          <Link
                            key={e.id}
                            href={`#${e.id}`}
                            className="truncate rounded-md border px-2 py-1 text-xs hover:bg-muted"
                            title={e.title}
                          >
                            {e.title}
                          </Link>
                        ))}
                        {list.length > 3 && (
                          <div className="text-xs text-muted-foreground">+{list.length - 3} more</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </m.div>

            {/* Also render a compact list below calendar */}
            <m.div
              className="mt-8 grid gap-6 md:grid-cols-2"
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.15 }}
            >
              {filtered.map((e) => (
                <m.div key={`cal-${e.id}`} variants={fadeUp}>
                  <EventCard e={e} />
                </m.div>
              ))}
            </m.div>
          </section>
        )}
      </div>
    </LazyMotion>
  );
}

// ---- Event Card with RSVP & CTAs ----
function EventCard({ e }: { e: EventItem }) {
  const start = new Date(e.date);
  const end = e.end ? new Date(e.end) : undefined;

  return (
    <Card id={e.id} className="group border-transparent bg-gradient-to-b from-background/90 to-muted/50 shadow-sm backdrop-blur transition hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle className="text-lg">{e.title}</CardTitle>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" />
              {formatDay(start)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {formatTime(start)}
              {end ? ` – ${formatTime(end)}` : null}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {e.location}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start">
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl"
            onClick={() => downloadICS(e)}
            aria-label="Add to calendar"
            title="Add to calendar (.ics)"
          >
            <Download className="h-4 w-4" />
          </Button>
          {e.livestreamUrl && (
            <Button asChild variant="outline" size="icon" className="rounded-xl" title="Watch livestream">
              <Link href={e.livestreamUrl} target="_blank" rel="noreferrer noopener">
                <Video className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{e.description}</p>

        {/* Tags */}
        {e.tags?.length ? (
          <div className="flex flex-wrap gap-1.5">
            {e.tags.map((t) => (
              <span key={t} className="inline-flex items-center rounded-full border px-2.5 py-1 text-xs text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
        ) : null}

        {/* Map embed */}
        {e.mapEmbed && (
          <div className="overflow-hidden rounded-2xl border">
            <iframe
              title={`Map: ${e.title}`}
              src={e.mapEmbed}
              className="h-56 w-full"
              loading="lazy"
            />
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs text-muted-foreground">
            {e.address ? e.address : e.location}
          </div>

          <RSVPButton e={e} />
        </div>
      </CardContent>
    </Card>
  );
}

// ---- RSVP slide-over (magic link style) ----
function RSVPButton({ e }: { e: EventItem }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    // Simulate magic link send
    setSent(true);
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="rounded-xl">
          <Ticket className="mr-2 h-4 w-4" />
          RSVP
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[86vw] max-w-md">
        <SheetHeader>
          <SheetTitle>RSVP — {e.title}</SheetTitle>
        </SheetHeader>
        <div className="mt-4 space-y-4">
          <div className="rounded-2xl border bg-background/60 p-3 text-sm text-muted-foreground backdrop-blur">
            {formatDay(new Date(e.date))} · {formatTime(new Date(e.date))}
          </div>

          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-3">
              <label className="block text-sm font-medium">Email address</label>
              <input
                required
                type="email"
                value={email}
                onChange={(ev) => setEmail(ev.target.value)}
                placeholder="you@example.com"
                className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none ring-0 focus:border-ring"
                aria-label="Email address"
              />
              <Button type="submit" className="w-full rounded-xl">
                Send magic link
              </Button>
              <p className="text-xs text-muted-foreground">
                We’ll email you a one-click RSVP confirmation — no account needed.
              </p>
            </form>
          ) : (
            <div className="space-y-3">
              <div className="rounded-2xl border bg-background/60 p-4 text-sm backdrop-blur">
                A magic link has been sent to <span className="font-medium">{email}</span>. Check your inbox to confirm your RSVP.
              </div>
              <Button
                variant="outline"
                className="w-full rounded-xl"
                onClick={() => setSent(false)}
              >
                Send again
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
