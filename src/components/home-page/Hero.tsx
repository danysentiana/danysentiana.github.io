import { Link } from "react-router-dom";
import { ArrowDownToLine } from "lucide-react";
import TechChip from "@/components/TechChip";
import { contact } from "@/data/contact";

const Hero = () => (
  <section className="shell pt-10 pb-24 md:pt-14 md:pb-32">
    <h1 className="font-bebas -ml-[0.03em] text-[clamp(4.75rem,24vw,12rem)] leading-[0.82]">
      Dany <br />
      Sentiana
    </h1>

    <div className="label mt-6 md:mt-8 md:text-sm">
      <p>Full-stack developer, back end focus</p>
      <p className="text-neutral-600 dark:text-neutral-400">
        Depok, Indonesia
      </p>
    </div>

    <p className="mt-9 max-w-2xl text-2xl leading-snug font-medium text-balance md:text-3xl md:leading-snug">
      I build and fix the back end of payment, HR, and operations systems.
    </p>

    <p className="mt-5 max-w-2xl text-lg leading-[1.75] text-pretty text-neutral-600 md:text-xl md:leading-[1.75] dark:text-neutral-300">
      2+ years and 30+ software projects, mostly with <TechChip name="Node.js" /> <TechChip name="Express.js" /> and{" "}
      <TechChip name="MySQL" />. I work at Kisel Group and freelance on projects like{" "}
      <Link to="/projects/15" className="link text-foreground">Teras Rimba</Link>.
    </p>

    <ul className="label mt-10 flex flex-wrap gap-x-7 gap-y-3 md:text-sm">
      <li>
        <a href={contact.cv} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5">
          Download CV <ArrowDownToLine className="size-3.5" aria-hidden="true" />
        </a>
      </li>
      <li><a href={`mailto:${contact.email}`} className="link">Email</a></li>
      <li><a href={contact.github} target="_blank" rel="noopener noreferrer" className="link">GitHub</a></li>
      <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a></li>
    </ul>
  </section>
);

export default Hero;
