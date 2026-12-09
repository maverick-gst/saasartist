import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Work",
  description:
    "What I'm building — AIQuity Life, GVR Unity Foundation, and the systems behind them.",
};

const stats = [
  { value: "120+", label: "API Routes" },
  { value: "30+", label: "AI Agents" },
  { value: "8", label: "Products" },
  { value: "1", label: "Mission" },
];


export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* Header */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-20">
        <p className="section-label mb-4">Work</p>
        <h1 className="editorial-heading text-3xl sm:text-4xl lg:text-5xl max-w-2xl">
          Everything ships under one roof.
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
          Not demos. Not side projects. Production systems that serve real
          people — built solo, powered by hyperfocus, driven by{" "}
          <a
            href="https://aiquitylife.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground border-b border-primary/40 hover:border-primary transition-colors"
          >
            one mission
          </a>
          .
        </p>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden mb-16">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-background p-5 text-center">
            <p className="text-2xl font-bold text-primary">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="warm-line" />

      {/* Featured: AIQuity Life */}
      <section className="py-16 sm:py-20">
        <a
          href="https://aiquitylife.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-xl border border-border/60 bg-card/50 p-6 sm:p-8 hover:border-primary/30 hover:shadow-md transition-all"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="section-label mb-2">The Platform</p>
              <h2 className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors">
                AIQuity Life
              </h2>
            </div>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
          </div>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground leading-relaxed">
            An AI platform that spans justice, finance, health, education,
            and personal growth. 120+ API routes, 30+ AI agents, 8 products
            under one roof. Built because my family needed it and nobody else
            was building it.
          </p>
          <p className="mt-3 text-xs text-muted-foreground/60">
            Next.js · FastAPI · LangGraph · PostgreSQL · MongoDB · Qdrant · GCP · K8s
          </p>
        </a>
      </section>

      {/* Featured: Foundation */}
      <a
        href="https://www.gvrunityfoundation.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="group block rounded-xl border border-border/60 bg-card/50 p-6 sm:p-8 hover:border-accent/30 hover:shadow-md transition-all mb-16"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
              The Foundation
            </p>
            <h2 className="text-2xl font-bold tracking-tight group-hover:text-accent transition-colors">
              GVR Unity Foundation
            </h2>
          </div>
          <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
        </div>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground leading-relaxed">
          Named after my father — Gangapuram Venkata Ramana. Education,
          justice, technology, and community. His values, made tangible.
        </p>
      </a>

    </div>
  );
}
