import TechTags from "@/components/TechTags";
import { techGroups } from "@/data/techIcons";
import { useLanguage } from "@/hooks/useLanguage";

const Stack = () => {
  const { t } = useLanguage();

  return (
    <section id="stack" className="shell pb-24 md:pb-32">
      <h2 className="outline-title">{t.stack}</h2>
      <dl className="mt-6 space-y-5 text-lg md:mt-8">
        {techGroups.map(({ label, items }) => (
          <div key={label} className="reveal grid gap-x-8 gap-y-2 md:grid-cols-[12rem_1fr]">
            <dt className="label pt-1.5 text-neutral-600 dark:text-neutral-400">{t.techGroups[label]}</dt>
            <dd>
              <TechTags items={items} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Stack;
