"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Github, Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { ModeToggle } from "../site/ModeToggle";
import { LocaleSwitcher } from "../site/locale-switcher";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Events", href: "/events" },
  { label: "Members", href: "/members" },
  {
    label: "Resources",
    href: "/blog",
    children: [
      { label: "Tutorials", href: "/blog?tag=tutorial" },
      { label: "Playbooks", href: "/blog?tag=playbook" },
      { label: "Guides", href: "/blog?tag=guide" },
      { label: "Docs", href: "/docs" },
    ],
  },
  { label: "About", href: "/about" },
];

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-1 md:flex">
      {NAV_ITEMS.map((item) => {
        const active =
          pathname === item.href || pathname?.startsWith(item.href + "/");
        const hasChildren = !!item.children?.length;

        if (!hasChildren) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-3 py-2 text-sm rounded-xl transition hover:opacity-90",
                active
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          );
        }

        // Simple “mega-light” dropdown (no portal to keep it SSR-friendly)
        return (
          <div key={item.href} className="relative group">
            <div
              className={cn(
                "flex items-center gap-1 px-3 py-2 text-sm rounded-xl cursor-default",
                active ? "bg-muted text-foreground" : "text-muted-foreground"
              )}
            >
              {item.label}
              <ChevronDown className="h-4 w-4 opacity-70" />
            </div>
            <div className="invisible absolute left-1/2 z-50 mt-2 w-56 -translate-x-1/2 rounded-2xl border bg-background p-2 opacity-0 shadow-xl backdrop-blur transition group-hover:visible group-hover:opacity-100">
              {item.children.map((child) => {
                const childActive =
                  pathname === child.href ||
                  pathname?.startsWith(child.href + "/");
                return (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={cn(
                      "block rounded-xl px-3 py-2 text-sm transition hover:bg-muted",
                      childActive ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {child.label}
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}

function MobileNav() {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Open menu" className="md:hidden rounded-xl">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="w-[86vw] max-w-sm p-0">
        <SheetHeader className="px-4 pb-2 pt-4">
          <SheetTitle className="text-left">SomDevz</SheetTitle>
        </SheetHeader>
        <Separator />
        <div className="flex flex-col gap-1 p-2">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname?.startsWith(item.href + "/");

            return (
              <div key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "block rounded-xl px-3 py-2 text-base",
                    active ? "bg-muted text-foreground" : "text-foreground"
                  )}
                >
                  {item.label}
                </Link>

                {item.children?.length ? (
                  <div className="ml-2 mt-1 flex flex-col">
                    {item.children.map((c) => {
                      const childActive =
                        pathname === c.href ||
                        pathname?.startsWith(c.href + "/");
                      return (
                        <Link
                          key={c.href}
                          href={c.href}
                          className={cn(
                            "rounded-lg px-3 py-1.5 text-sm text-muted-foreground",
                            childActive && "bg-muted text-foreground"
                          )}
                        >
                          {c.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <Separator className="my-2" />
        <div className="flex items-center justify-between px-3 py-2">
          <LocaleSwitcher />
          <ModeToggle />
        </div>
        <div className="px-3 pb-4">
          <Button asChild className="w-full rounded-xl">
            <Link
              href="https://github.com/SomDevz"
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github className="mr-2 h-4 w-4" />
              Join on GitHub
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function SiteHeader() {
  const scrolled = useScrolled(8);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition",
        scrolled
          ? "border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm"
          : "border-transparent bg-background/40 backdrop-blur supports-[backdrop-filter]:bg-background/30"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        {/* Brand */}
        <Link
          href="/"
          className="rounded-xl px-2 text-base font-semibold tracking-tight hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          SomDevz
        </Link>

        {/* Desktop nav */}
        <DesktopNav />

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <LocaleSwitcher />
            <ModeToggle />
            <Button asChild className="rounded-xl">
              <Link
                href="https://github.com/SomDevz"
                target="_blank"
                rel="noreferrer noopener"
              >
                <Github className="mr-2 h-4 w-4" />
                Join
              </Link>
            </Button>
          </div>

          {/* Mobile menu */}
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
