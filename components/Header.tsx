"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/blog", label: "Writing" },
  { href: "/contact", label: "Say Hi" },
];

const externalLinks = [
  { href: "https://aiquitylife.com", label: "AIQuity Life" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight">
            SaaS<span className="text-primary">Artist</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative px-3 py-1.5 text-sm transition-colors",
                pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
                  ? "text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {(pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))) && (
                <span className="absolute -bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-primary" />
              )}
              {link.label}
            </Link>
          ))}
          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="ml-3 pl-3 border-l border-border">
            <ThemeToggle />
          </div>
        </nav>
      </div>
      <div className="warm-line" />
    </header>
  );
}
