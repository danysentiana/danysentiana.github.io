import { ArrowRight } from "lucide-react";
import type { CaseStudy as CaseStudyData } from "@/data/projects";
import { useLanguage } from "@/hooks/useLanguage";

const labelClass = "label text-neutral-600 dark:text-neutral-400";

const CaseStudy = ({ title, sections, flow, comparison }: CaseStudyData) => {
  const { t } = useLanguage();

  return (
    <section className="mt-20">
      <p className={labelClass}>{t.caseStudy}</p>
      <h2 className="mt-2 max-w-3xl font-bebas text-5xl leading-[0.95] text-balance md:text-6xl">{title}</h2>

      <dl className="mt-8">
        {sections.map(({ label, text }) => (
          <div key={label} className="grid gap-x-8 gap-y-2 border-t py-6 md:grid-cols-[12rem_1fr]">
            <dt className="label pt-1.5 text-brand">{label}</dt>
            <dd className="copy max-w-2xl">{text}</dd>
          </div>
        ))}
      </dl>

      {flow && (
        <ol className="mt-2 grid gap-7 md:auto-cols-fr md:grid-flow-col md:gap-6">
          {flow.map(({ title, note }, i) => (
            <li key={title} className="relative rounded-lg border bg-neutral-100 p-4 dark:bg-neutral-900">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-1 leading-snug text-neutral-600 dark:text-neutral-400">{note}</p>
              {i < flow.length - 1 && (
                <ArrowRight
                  className="absolute -bottom-6 left-4 size-5 rotate-90 text-brand md:top-1/2 md:-right-[22px] md:bottom-auto md:left-auto md:-translate-y-1/2 md:rotate-0"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ol>
      )}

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
            {t.simplifiedCode}
          </figcaption>
        </figure>
      )}
    </section>
  );
};

export default CaseStudy;
