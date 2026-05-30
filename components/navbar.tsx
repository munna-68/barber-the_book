import Link from "next/link";
import { Button } from "./button";

const links = [
  { label: "Home", href: "#home", active: true },
  { label: "Services", href: "#services" },
  { label: "The Crew", href: "#crew" },
  { label: "Booking", href: "#booking" },
];

function BrandMark() {
  return (
    <span className="flex h-7 w-7 items-center justify-center border-2 border-on-surface">
      <span className="flex h-4 w-4 items-center justify-center border border-on-surface">
        <span className="h-4 w-[2px] bg-on-surface" />
      </span>
    </span>
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-on-surface bg-background/95">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 md:px-16">
        <Link href="#home" className="flex items-center gap-3">
          <BrandMark />
          <span className="font-display text-[1rem] font-bold uppercase tracking-[0.04em] text-on-surface md:text-[1.05rem]">
            The Shop
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`font-mono text-[12px] uppercase tracking-[0.18em] ${
                link.active
                  ? "border-b-2 border-on-surface pb-1 text-on-surface"
                  : "text-on-surface-variant"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="#booking" className="px-5 py-2.5">
            Book Now
          </Button>
        </div>

        <details className="relative md:hidden">
          <summary className="list-none border-2 border-on-surface px-4 py-2 font-mono text-[12px] uppercase tracking-[0.18em]">
            Menu
          </summary>
          <div className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-52 border-2 border-on-surface bg-background p-3">
            <div className="flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="border-b border-outline/30 py-3 font-mono text-[12px] uppercase tracking-[0.18em] last:border-b-0"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
