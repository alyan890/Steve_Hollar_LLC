import type { Faq } from "@/lib/services";
import JsonLd from "./JsonLd";

// Visible FAQ list + matching FAQPage schema. Answers are written answer-first so
// Google and AI assistants can quote them directly.
export default function FaqSection({ faqs, heading = "FREQUENTLY ASKED QUESTIONS" }: { faqs: Faq[]; heading?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="py-20 bg-charcoal-soft">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="font-display text-3xl md:text-5xl mb-10">{heading}</h2>
        <div className="divide-y divide-concrete/20 border-y border-concrete/20">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="cursor-pointer list-none flex items-start justify-between gap-6">
                <h3 className="text-lg md:text-xl font-semibold text-off-white">{f.q}</h3>
                <span className="font-mono text-safety-green text-xl leading-none group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-4 text-concrete-light leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </section>
  );
}
