import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/data/articles";
import { CursorCard } from "@/components/ui/CursorCard";
import { LinkedInIcon, MediumIcon } from "@/components/ui/BrandIcons";

const OUTLINE_LENGTH = 5;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

const formatTag = (tag: string) => tag.replace(/-/g, " ");

function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
      <span className="inline-flex items-center gap-1.5 text-accent">
        <MediumIcon className="h-4 w-4" />
        Medium
      </span>
      <time dateTime={article.publishedAt}>
        {formatDate(article.publishedAt)}
      </time>
      <span>{article.readingTime} read</span>
    </div>
  );
}

/** Compact card for the home page. The whole card opens the article. */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <CursorCard as="article" className="h-full hover:border-accent/40">
      <div className="flex h-full flex-col p-6 sm:p-8">
        <ArticleMeta article={article} />
        <h3 className="mt-6 text-balance text-2xl font-semibold tracking-tight text-text">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0"
          >
            {article.title}
          </a>
        </h3>
        <p className="mt-4 leading-relaxed text-muted line-clamp-4">
          {article.summary}
        </p>
        <span
          aria-hidden
          className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-accent"
        >
          Read on Medium
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </CursorCard>
  );
}

/** Full entry for /articles: summary, outline, and a link to the whole piece. */
export function ArticleFeature({ article }: { article: Article }) {
  const outline = article.outline.slice(0, OUTLINE_LENGTH);
  const remaining = article.outline.length - outline.length;

  return (
    <CursorCard as="article">
      <div className="grid lg:grid-cols-[1.45fr_1fr]">
        <div className="flex flex-col p-6 sm:p-10">
          <ArticleMeta article={article} />
          <h2 className="mt-6 text-balance text-h3 font-semibold tracking-tight text-text">
            {article.title}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">{article.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-border bg-bg/60 px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {formatTag(tag)}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read the full article on Medium: ${article.title}`}
              className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/[0.06] px-5 py-2.5 text-sm font-medium text-accent transition-colors duration-300 hover:bg-accent/[0.14]"
            >
              Read the full article
              <ArrowUpRight className="h-4 w-4" />
            </a>
            {article.linkedinUrl && (
              <a
                href={article.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
              >
                <LinkedInIcon className="h-4 w-4" />
                Discussion on LinkedIn
              </a>
            )}
          </div>
        </div>

        {outline.length > 0 && (
          <div className="border-t border-border bg-bg/40 p-6 sm:p-10 lg:border-l lg:border-t-0">
            <h3 className="section-label">What's inside</h3>
            <ol className="mt-6 space-y-4">
              {outline.map((heading, i) => (
                <li
                  key={heading}
                  className="flex gap-4 text-[15px] leading-snug text-text/85"
                >
                  <span className="pt-0.5 font-mono text-xs text-accent/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {heading}
                </li>
              ))}
            </ol>
            {remaining > 0 && (
              <p className="mt-5 pl-8 font-mono text-xs text-muted">
                + {remaining} more in the article
              </p>
            )}
          </div>
        )}
      </div>
    </CursorCard>
  );
}
