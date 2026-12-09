import Link from "next/link";
import Hero from "@/components/Hero";
import StatsRow from "@/components/StatsRow";
import WhatIDo from "@/components/WhatIDo";
import AboutFacts from "@/components/AboutFacts";
import CategoryIcon, { categoryGradients } from "@/components/CategoryIcon";
import { currentFocus, projects } from "@/lib/data";

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <div>
      <Hero />
      <StatsRow />
      <WhatIDo />

      <section className="py-16 sm:py-20 border-t border-line">
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-calligraphic text-3xl sm:text-4xl text-ink">Currently</h2>
            <Link href="/experience" className="font-mono text-xs uppercase tracking-wide text-ink-soft hover:text-accent transition-colors">
              Full experience &rarr;
            </Link>
          </div>
          <p className="font-hand text-xl text-secondary mb-6">Two questions keeping me busy lately.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {currentFocus.map((focus, index) => (
              <article key={focus.id} className="rounded-2xl border border-line p-6 sm:p-7 flex flex-col" style={{ background: index === 0 ? "var(--blush)" : "var(--bg-raised)" }}>
                <p className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">{focus.tag}</p>
                <h3 className="font-display text-2xl text-ink leading-snug mt-3">{focus.title}</h3>
                <div className="mt-4 space-y-3 flex-1">
                  {focus.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm text-ink-soft leading-relaxed">{paragraph}</p>)}
                </div>
                <Link href={focus.link} className="mt-6 text-xs font-mono uppercase tracking-wide text-ink underline underline-offset-4">{focus.linkLabel} &rarr;</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-t border-line">
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-calligraphic text-3xl sm:text-4xl text-ink">Selected Work</h2>
            <Link href="/work" className="font-mono text-xs uppercase tracking-wide text-ink-soft hover:text-accent transition-colors">
              All projects &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {featured.map((p) => (
              <Link key={p.slug} href="/work" className="group rounded-2xl border border-line overflow-hidden bg-raised hover:shadow-[0_8px_30px_var(--shadow)] transition-shadow">
                <div className="h-28 relative flex items-center justify-between px-4" style={{ background: categoryGradients[p.category] }}>
                  <span className="font-mono text-[10px] uppercase tracking-wide text-white/80 bg-black/20 rounded-full px-2.5 py-1">
                    {p.category}
                  </span>
                  <CategoryIcon category={p.category} className="h-9 w-9 opacity-90" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base text-ink leading-snug">{p.title}</h3>
                  <p className="mt-2 text-xs text-ink-faint">{p.stack.slice(0, 3).join(" · ")}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AboutFacts />
    </div>
  );
}
