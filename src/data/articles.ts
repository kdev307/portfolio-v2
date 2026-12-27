import synced from "./articles.json";

export interface Article {
  id: string;
  title: string;
  url: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  summary: string;
  /** Section headings, shown as "What's inside". */
  outline: string[];
  /** Companion LinkedIn post, if there is one. */
  linkedinUrl?: string;
}

/**
 * Optional hand-written extras, keyed by Medium article id (the last part of
 * its URL). Everything else comes from Medium via scripts/fetch-articles.mjs —
 * new articles appear on the next build with no changes here.
 */
const extras: Record<string, Partial<Pick<Article, "summary" | "linkedinUrl">>> = {
  d9aa3db5b120: {
    summary:
      "You published the change, flushed Dispatcher, purged the CDN, and the old page is still there. Follow a page through AEM the way a book travels from its author's desk to a reader's shelf, and learn a repeatable order for finding the one layer holding the stale copy, then fixing only that.",
  },
  bd14c54a56bf: {
    summary:
      "A multi-step job application form, looked at three ways: imperative, declarative, and configuration-driven. What each approach costs, why flexibility can make debugging harder, and how to tell when a UI's structure should live in data instead of JSX.",
    linkedinUrl:
      "https://www.linkedin.com/posts/kdev307_from-make-it-work-to-make-it-adapt-activity-7500428498214465536-s4Fw",
  },
};

/** Published articles, newest first. */
export const articles: Article[] = synced.map((article) => ({
  ...article,
  ...extras[article.id],
}));
