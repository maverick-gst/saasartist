import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { BlogCard } from "@/components/BlogCard";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Writing",
  description: "On grief, building, ADHD, AI, and the systems that shape our lives.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <Section>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Writing</h1>
      <p className="mt-2 text-muted-foreground">
        On grief, building, ADHD, AI, and the systems that shape our lives.
      </p>

      {posts.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">No posts yet. Check back soon.</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-4">
          {posts.map((post) => (
            <BlogCard key={post.slug} {...post} />
          ))}
        </div>
      )}
    </Section>
  );
}
