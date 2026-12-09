"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  featured?: boolean;
}

export function ProjectCard({
  title,
  description,
  tags,
  href,
  featured,
}: ProjectCardProps) {
  const Wrapper = href ? "a" : "div";
  const linkProps = href
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <Wrapper
        {...linkProps}
        className={cn(
          "group block rounded-xl border border-border bg-card p-5 transition-all hover:shadow-lg hover:border-primary/30",
          featured && "ring-1 ring-primary/20"
        )}
      >
        <div className="flex items-start justify-between">
          <h3 className="font-semibold group-hover:text-primary transition-colors">
            {title}
          </h3>
          {href && (
            <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          )}
        </div>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </Wrapper>
    </motion.div>
  );
}
