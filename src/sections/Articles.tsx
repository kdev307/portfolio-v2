import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/layout/Reveal";
import { ArticleCard } from "@/components/previews/ArticlePreview";
import { articles } from "@/data/articles";

export function Articles() {
    // Newest two, as cards; the full list lives at /articles.
    const preview = articles.slice(0, 2);

    return (
        <Section
            id="articles"
            index="04"
            label="Articles"
            title="Hard-won lessons, written to be useful."
            watermark="WRITE"
            watermarkDirection="right"
            glyph="arc"
            glyphCorner="tr"
        >
            <p className="-mt-6 mb-10 max-w-2xl leading-relaxed text-muted">
                Deep dives into the problems I've met in real projects,
                published on Medium.
            </p>

            <div className="grid gap-5 md:grid-cols-2">
                {preview.map((article, i) => (
                    <Reveal key={article.id} delay={i * 0.06}>
                        <ArticleCard article={article} />
                    </Reveal>
                ))}
            </div>

            <Reveal delay={0.1}>
                <Link
                    to="/articles"
                    className="group mt-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-text"
                >
                    View all articles
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
            </Reveal>
        </Section>
    );
}
