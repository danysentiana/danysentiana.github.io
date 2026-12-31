import { journeyData } from "@/data/journey";
import { useLanguage } from "@/hooks/useLanguage";

const Experience = () => {
  const { language, t } = useLanguage();

  return (
    <section id="experience" className="shell pb-24 md:pb-32">
      <h2 className="outline-title">{t.menu.experience}</h2>
      <ol className="mt-6 md:mt-8">
        {journeyData[language].map((item) => (
          <li key={item.organization} className="reveal grid gap-x-8 gap-y-2 border-t py-7 md:grid-cols-[12rem_1fr]">
            <p className="label pt-1.5 text-neutral-600 dark:text-neutral-400">{item.date}</p>
            <div className="max-w-2xl">
              <h3 className="text-xl font-semibold">{item.organization}</h3>
              <p className="text-lg">{item.role}</p>
              <ul className="copy mt-2 space-y-2">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Experience;
