import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/config";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="inline-flex" aria-label="Makizi Raw Honey home">
      <img
        src={light ? "/brand/logo-light.svg" : "/brand/logo-primary.svg"}
        alt="Makizi Raw Honey"
        className={light ? "h-28 w-auto" : "h-14 w-auto"}
        width={light ? 115 : 220}
        height={light ? 100 : 190}
      />
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-honey-200/70 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-bark-800 hover:text-honey-700"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm">
            <a href="#shop">Shop honey</a>
          </Button>
        </div>

        <button
          className="rounded-lg p-2 text-bark-800 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-honey-200/70 bg-cream md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3" aria-label="Mobile">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-bark-800 hover:bg-honey-100"
              >
                {l.label}
              </a>
            ))}
            <Button asChild className="mt-2">
              <a href="#shop" onClick={() => setOpen(false)}>
                Shop honey
              </a>
            </Button>
            <a
              href={SITE.academyUrl}
              className="mt-2 px-2 py-2 text-sm font-semibold text-leaf-600"
            >
              Go to Makizi Academy
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
