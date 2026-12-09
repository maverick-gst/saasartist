import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { MdxContent } from "@/components/MdxContent";

export const dynamic = "force-static";

export default function HomePage() {
  const posts = getAllPosts();
  const latest = posts.length > 0 ? getPostBySlug(posts[0].slug) : null;

  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* Hero */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-20">
        <h1 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl max-w-3xl">
          I build systems that give people{" "}
          <span className="text-primary">power</span> over the systems that
          govern their lives.
        </h1>
        <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed">
          I&apos;m Sai Teja. Two years ago, I lost my father. What followed —
          broken legal systems, financial chaos, bureaucratic cruelty — showed me
          how helpless ordinary people are against the systems meant to protect
          them. So I started building{" "}
          <a
            href="https://aiquitylife.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground border-b border-primary/40 hover:border-primary transition-colors"
          >
            AIQuity Life
          </a>
          .
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-8">
          <a
            href="https://aiquitylife.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            AIQuity Life <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {latest && (
        <>
          <div className="warm-line" />
          <section className="py-16 sm:py-20">
            <time
              dateTime={latest.date}
              className="text-sm text-muted-foreground"
            >
              {new Date(latest.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {latest.title}
            </h2>
            <article className="mt-10">
              <MdxContent source={latest.content} />
            </article>
          </section>
        </>
      )}
    </div>
  );
}
