import type { CaseStudy as CaseStudyData } from "@/data/projects";

const labelClass = "label text-neutral-600 dark:text-neutral-400";

const CaseStudy = ({ title, sections, comparison }: CaseStudyData) => (
  <section className="mt-20">
    <p className={labelClass}>Case study</p>
    <h2 className="mt-2 max-w-3xl font-bebas text-5xl leading-[0.95] text-balance md:text-6xl">{title}</h2>

    <dl className="mt-8">
      {sections.map(({ label, text }) => (
        <div key={label} className="grid gap-x-8 gap-y-2 border-t py-6 md:grid-cols-[12rem_1fr]">
          <dt className="label pt-1.5 text-brand">{label}</dt>
          <dd className="copy max-w-2xl">{text}</dd>
        </div>
      ))}
    </dl>

    {comparison && (
      <figure className="mt-2">
        <div className="grid gap-4 md:grid-cols-2">
          {comparison.map(({ label, code }) => (
            <div key={label} className="min-w-0 rounded-lg border bg-neutral-100 p-5 dark:bg-neutral-900">
              <p className={labelClass}>{label}</p>
              <pre className="mt-3 overflow-x-auto font-mono text-sm leading-relaxed" tabIndex={0}>
                <code>{code}</code>
              </pre>
            </div>
          ))}
        </div>
        <figcaption className="mt-3 text-neutral-600 dark:text-neutral-400">
          Simplified example, not the production code.
        </figcaption>
      </figure>
    )}
  </section>
);

export default CaseStudy;
