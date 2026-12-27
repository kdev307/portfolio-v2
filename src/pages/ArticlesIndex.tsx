import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { articles } from "@/data/articles";
import { ArticleFeature } from "@/components/previews/ArticlePreview";
import { MoreArticles } from "@/components/previews/MoreArticles";
import { Reveal } from "@/components/layout/Reveal";
import { PageBackdrop } from "@/components/graphics/PageBackdrop";
import { fadeUp } from "@/lib/motion";

export function ArticlesIndex() {
  return (
    <>
    <PageBackdrop label="WRITE" />
    <main className="relative z-10 mx-auto min-h-svh w-full max-w-content px-6 pb-32 pt-28 sm:px-8 md:pt-32">
      <Link
        to="/"
        state={{ scrollTo: "articles" }}
        className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Home
      </Link>

      <motion.header
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mt-8 max-w-3xl"
      >
        <span className="section-label">Articles</span>
        <h1 className="mt-4 text-balance text-h1 font-semibold tracking-tightest">
          Hard-won lessons, written to be useful.
        </h1>
        <p className="mt-5 max-w-xl text-lead text-muted">
          Everything I've published on Medium: longer pieces on learnings and problems faced.
        </p>
      </motion.header>

      <div className="mt-14 space-y-8">
        {articles.map((article) => (
          <Reveal key={article.id}>
            <ArticleFeature article={article} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20">
        <MoreArticles />
      </Reveal>
    </main>
    </>
  );
}
