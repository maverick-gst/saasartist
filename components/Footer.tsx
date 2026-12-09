import Link from "next/link";
import { Github, Linkedin, Twitter, Rss } from "lucide-react";

const socialLinks = [
  { href: "https://github.com/maverick-gst", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/sai-teja-gangapuram", icon: Linkedin, label: "LinkedIn" },
  { href: "https://twitter.com/MaverickGST", icon: Twitter, label: "Twitter" },
  { href: "/api/rss", icon: Rss, label: "RSS" },
];

export function Footer() {
  return (
    <footer className="mt-auto">
      <div className="warm-line" />
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="section-label mb-3">Navigate</p>
            <div className="flex flex-col gap-1.5">
              {[
                { href: "/blog", label: "Writing" },
                { href: "/contact", label: "Say Hi" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="section-label mb-3">Connect</p>
            <div className="flex flex-col gap-1.5">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors w-fit"
                  aria-label={link.label}
                >
                  <link.icon className="h-3.5 w-3.5" />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="section-label mb-3">Now</p>
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="text-sm text-muted-foreground">Building AIQuity Life</span>
            </div>
            <p className="text-xs text-muted-foreground/60">
              Bangalore, India
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between">
          <p className="text-xs text-muted-foreground/40">
            &copy; {new Date().getFullYear()} Sai Teja Gangapuram
          </p>
          <p className="text-xs text-muted-foreground/40">
            From grief, purpose.
          </p>
        </div>
      </div>
    </footer>
  );
}
