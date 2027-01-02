import { Link } from "react-router-dom";
import { ArrowDownToLine } from "lucide-react";
import NappingBirds from "@/components/NappingBirds";
import NappingCat from "@/components/NappingCat";
import TechChip from "@/components/TechChip";
import { contact } from "@/data/contact";
import { useLanguage } from "@/hooks/useLanguage";
import { voiceOnHover } from "@/lib/sound";

const Hero = () => {
  const { language, t } = useLanguage();
  const terasRimba = <Link to="/projects/15" className="link text-foreground">Teras Rimba</Link>;

  return (
    <section className="shell pt-10 pb-24 md:pt-14 md:pb-32">
      <div className="relative font-bebas text-[clamp(4.75rem,24vw,12rem)] leading-[0.82]">
        <h1 className="-ml-[0.03em]">
          Dany <br />
          Sentiana
        </h1>
        {/* On the flat left corner of the last N (centered, they would read as "Ñ"), in the empty space beside the short first line. */}
        <span className="absolute top-[0.835em] left-[2.2em] -translate-x-1/2 -translate-y-full">
          <NappingBirds />
        </span>
      </div>

      <div className="label mt-6 md:mt-8 md:text-sm">
        <p>{t.hero.role}</p>
        <p className="text-neutral-600 dark:text-neutral-400">
          Depok, Indonesia
        </p>
      </div>

      <p className="mt-9 max-w-2xl text-2xl leading-snug font-medium text-balance md:text-3xl md:leading-snug">
        {t.hero.headline}
      </p>

      <p className="mt-5 max-w-2xl text-lg leading-[1.75] text-pretty text-neutral-600 md:text-xl md:leading-[1.75] dark:text-neutral-300">
        {language === "id" ? (
          <>
            Pengalaman 2+ tahun dan 30+ proyek software, termasuk sistem keuangan, HR, dan operasional, sebagian besar
            dengan <TechChip name="Node.js" /> <TechChip name="Express.js" /> dan <TechChip name="MySQL" />. Saya bekerja di
            Kisel Group, mengerjakan proyek freelance seperti {terasRimba}, dan ikut meeting klien mendampingi analis.
          </>
        ) : (
          <>
            2+ years and 30+ software projects, including finance, HR, and operations systems, mostly with{" "}
            <TechChip name="Node.js" /> <TechChip name="Express.js" /> and <TechChip name="MySQL" />. I work at Kisel Group,
            freelance on projects like {terasRimba}, and join client meetings alongside an analyst.
          </>
        )}
      </p>

      <ul className="label mt-10 flex flex-wrap gap-x-7 gap-y-3 md:text-sm">
        <li>
          <a href={contact.cv} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
            {t.hero.downloadCv} <ArrowDownToLine className="size-3.5" aria-hidden="true" />
          </a>
        </li>
        <li><a href={`mailto:${contact.email}`} className="link">Email</a></li>
        <li>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            onPointerEnter={voiceOnHover("trill")}
            className="link group relative inline-block"
          >
            GitHub
            <NappingCat className="absolute -right-1.5 bottom-full -mb-0.5 w-8" />
          </a>
        </li>
        <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a></li>
      </ul>
    </section>
  );
};

export default Hero;
