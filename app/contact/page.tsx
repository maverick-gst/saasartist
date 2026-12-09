import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Say Hi",
  description: "Get in touch with Sai Teja Gangapuram.",
};

const channels = [
  { label: "Email", value: "saiteja.gpr@gmail.com", href: "mailto:saiteja.gpr@gmail.com" },
  { label: "Twitter", value: "@MaverickGST", href: "https://twitter.com/MaverickGST" },
  { label: "LinkedIn", value: "Sai Teja Gangapuram", href: "https://linkedin.com/in/sai-teja-gangapuram" },
  { label: "GitHub", value: "maverick-gst", href: "https://github.com/maverick-gst" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-20">
        <p className="section-label mb-4">Say Hi</p>
        <h1 className="editorial-heading text-3xl sm:text-4xl lg:text-5xl max-w-xl">
          I&apos;d love to hear from you.
        </h1>
        <p className="mt-6 max-w-lg text-muted-foreground leading-relaxed">
          Whether it&apos;s about AI, social impact, building through hard
          times, ADHD, or you just want to share your story — I&apos;m always
          up for a real conversation. No formalities needed.
        </p>
      </section>

      <div className="warm-line" />

      <section className="py-16 sm:py-20">
        <div className="space-y-0 divide-y divide-border">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith("mailto") ? undefined : "_blank"}
              rel={channel.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="group flex items-center justify-between py-5 hover:pl-2 transition-all"
            >
              <div className="flex items-baseline gap-4 sm:gap-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary w-20 shrink-0">
                  {channel.label}
                </span>
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {channel.value}
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary transition-colors" />
            </a>
          ))}
        </div>
      </section>

      <div className="warm-line" />

      <section className="py-16 sm:py-20 text-center">
        <p className="text-sm text-muted-foreground/50">
          Based in Bangalore, India · Open to collaborations worldwide
        </p>
      </section>
    </div>
  );
}
