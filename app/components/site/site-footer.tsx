// src/components/site/site-footer.tsx
"use client";

import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="relative border-t">
      {/* glassy top band */}
      <div className="border-b bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-center md:flex-row md:text-left">
          <div>
            <h4 className="text-xl font-semibold">Join the SomDevz community</h4>
            <p className="mt-1 text-sm text-muted-foreground">
              Get updates on projects, events, and resources.
            </p>
          </div>
          <form
            className="flex w-full max-w-md items-center gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="you@example.com"
              className="h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none ring-0 focus:border-ring"
              aria-label="Email address"
              required
            />
            <Button type="submit" className="h-11 rounded-xl">
              <Mail className="mr-2 h-4 w-4" />
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* link columns */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-12 sm:grid-cols-3 md:grid-cols-5">
        <div className="col-span-2 md:col-span-2">
          <Link href="/" className="text-lg font-semibold">SomDevz</Link>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Code. Collaborate. Empower Somali Developers.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <Button asChild size="icon" variant="outline" className="rounded-xl" aria-label="SomDevz on GitHub">
              <Link href="https://github.com/SomDevz" target="_blank" rel="noreferrer noopener">
                <Github className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="icon" variant="outline" className="rounded-xl" aria-label="SomDevz on Twitter">
              <Link href="https://twitter.com" target="_blank" rel="noreferrer noopener">
                <Twitter className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="icon" variant="outline" className="rounded-xl" aria-label="SomDevz on LinkedIn">
              <Link href="https://linkedin.com" target="_blank" rel="noreferrer noopener">
                <Linkedin className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div>
          <h5 className="text-sm font-semibold">Projects</h5>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link className="hover:text-foreground" href="/projects">Browse Projects</Link></li>
            <li><Link className="hover:text-foreground" href="/projects?tag=good-first-issue">Good First Issues</Link></li>
            <li><Link className="hover:text-foreground" href="/projects/submit">Submit a Project</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-sm font-semibold">Community</h5>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link className="hover:text-foreground" href="/members">Members</Link></li>
            <li><Link className="hover:text-foreground" href="/events">Events</Link></li>
            <li><Link className="hover:text-foreground" href="/about#coc">Code of Conduct</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-sm font-semibold">Resources</h5>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link className="hover:text-foreground" href="/blog">Guides & Tutorials</Link></li>
            <li><Link className="hover:text-foreground" href="/about">About</Link></li>
            <li><Link className="hover:text-foreground" href="/blog?tag=playbook">Playbooks</Link></li>
          </ul>
        </div>
      </div>

      {/* legal bar */}
      <div className="border-t bg-background/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} SomDevz. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link className="hover:text-foreground" href="/legal/terms">Terms</Link>
            <Link className="hover:text-foreground" href="/legal/privacy">Privacy</Link>
            <span className="inline-flex items-center gap-1">
              <Globe className="h-3.5 w-3.5" />
              Somalia · Global
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
