// src/components/site/locale-switcher.tsx
"use client";

import { usePathname, useRouter } from "next/navigation";

const SUPPORTED = ["en", "so"] as const;
type Locale = (typeof SUPPORTED)[number];

function swapLocaleInPath(pathname: string, next: Locale) {
  const parts = pathname.split("/");
  // parts[0] is "", so locale (if present) is parts[1]
  if (SUPPORTED.includes(parts[1] as Locale)) {
    parts[1] = next;
    return parts.join("/") || "/";
  }
  // No locale segment -> insert one
  parts.splice(1, 0, next);
  return parts.join("/") || "/";
}

export function LocaleSwitcher() {
  const pathname = usePathname() || "/";
  const router = useRouter();

  const current =
    (pathname.split("/")[1] as Locale) && SUPPORTED.includes(pathname.split("/")[1] as Locale)
      ? (pathname.split("/")[1] as Locale)
      : ("en" as Locale);

  function switchTo(next: Locale) {
    const to = swapLocaleInPath(pathname, next);
    router.push(to);
  }

  return (
    <div className="inline-flex overflow-hidden rounded-xl border">
      <button
        type="button"
        onClick={() => switchTo("en")}
        className={`px-3 py-2 text-sm ${current === "en" ? "bg-muted" : ""}`}
        aria-pressed={current === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchTo("so")}
        className={`px-3 py-2 text-sm ${current === "so" ? "bg-muted" : ""}`}
        aria-pressed={current === "so"}
      >
        SO
      </button>
    </div>
  );
}
