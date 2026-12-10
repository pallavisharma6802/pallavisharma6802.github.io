import { facts } from "@/lib/data";
import { Sparkle } from "./Blobs";

export default function AboutFacts() {
  return (
    <section className="py-16 sm:py-20 border-t border-line bg-raised relative overflow-hidden">
      <Sparkle className="hidden sm:block absolute top-10 right-16 w-5" />
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <h2 className="font-calligraphic text-3xl sm:text-4xl text-ink mb-2">A bit more about me</h2>

        <div className="mt-6 max-w-2xl space-y-4">
          {facts.map((f, i) => (
            <div
              key={f}
              className="reveal border-l-2 border-line pl-4 py-1 text-sm text-ink-soft leading-relaxed"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              {f}
            </div>
          ))}
        </div>
        <a href="https://github.com/pallavisharma6802/DoIT-Help-Desk-Agent" target="_blank" rel="noreferrer" className="inline-block mt-5 text-xs font-mono text-ink underline underline-offset-4">See the DoIT agent &rarr;</a>
      </div>
    </section>
  );
}
