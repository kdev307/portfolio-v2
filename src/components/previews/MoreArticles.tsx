import { ArrowUpRight } from "lucide-react";
import { MediumIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

const mediumUrl = profile.socials.find((s) => s.label === "Medium")?.href;

/** Glowing sign-off for /articles: more is coming, and where to find it. */
export function MoreArticles() {
  return (
    <aside className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-3 animate-glow rounded-[2rem] bg-accent/25 blur-2xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-accent/40 bg-surface px-6 py-12 text-center sm:px-10 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_50%_0%,rgba(190,242,100,0.16),transparent_70%)]"
        />
        <div className="relative flex flex-col items-center">
          <h2 className="text-h2 font-semibold tracking-tightest text-text">
            More to come<span className="text-accent">.</span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            A few more are on the writing desk. They'll land on my Medium
            profile first.
          </p>
          <a
            href={mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-shadow duration-300 hover:shadow-[0_0_32px_rgba(190,242,100,0.45)]"
          >
            <MediumIcon className="h-5 w-5" />
            Visit my Medium profile
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </aside>
  );
}
