import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guides } from "@/data/guides";
import type { GuidePage } from "@/types/content";
import { getPageImage, IMAGE_HEIGHT, IMAGE_WIDTH } from "@/lib/images";

function excerpt(text: string, max = 120) {
  return text.length > max ? `${text.slice(0, max - 3).trimEnd()}…` : text;
}

/**
 * Blog post cards with thumbnails. Pass `exclude` to hide the current post,
 * `slugs` to pick posts, `newestFirst` to sort by publish date. Blog posts by
 * default; pass `posts` and `basePath` for another set (e.g. calculator guides).
 */
export function GuideCards({
  exclude,
  slugs,
  headingLevel = "h3",
  newestFirst = false,
  posts = guides,
  basePath = "/blog",
  linkLabel = "Read article",
}: {
  exclude?: string;
  slugs?: string[];
  headingLevel?: "h2" | "h3";
  newestFirst?: boolean;
  posts?: GuidePage[];
  basePath?: string;
  linkLabel?: string;
}) {
  const Heading = headingLevel;
  const items = posts.filter((g) => g.slug !== exclude && (!slugs || slugs.includes(g.slug)));
  if (newestFirst) items.sort((a, b) => b.published.localeCompare(a.published));

  return (
    <ul className={`grid gap-5 sm:grid-cols-2 ${items.length >= 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((guide) => {
        const href = `${basePath}/${guide.slug}`;
        const image = getPageImage(href);
        return (
          <li key={guide.slug}>
            <Link
              href={href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/50"
            >
              {image && (
                <Image
                  src={image.src}
                  alt=""
                  width={IMAGE_WIDTH}
                  height={IMAGE_HEIGHT}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full border-b border-line"
                />
              )}
              <span className="flex flex-1 flex-col p-5">
                <Heading className="font-semibold text-ink group-hover:text-accent-strong">{guide.title}</Heading>
                <span className="mt-1.5 block flex-1 text-sm leading-relaxed text-muted">
                  {excerpt(guide.metaDescription)}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  {linkLabel}
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
