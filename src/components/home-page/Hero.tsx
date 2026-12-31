import { Link } from "react-router-dom";
import { ArrowDownToLine } from "lucide-react";
import LocalTime from "@/components/LocalTime";
import TechChip from "@/components/TechChip";
import { contact } from "@/data/contact";

const Hero = () => (
  <section className="shell pt-10 pb-24 md:pt-14 md:pb-32">
    <h1 className="font-bebas -ml-[0.03em] text-[clamp(4.75rem,24vw,12rem)] leading-[0.82]">
      Dany <br />
      Sentiana
    </h1>

    <div className="label mt-6 md:mt-8 md:text-sm">
      <p>Full-stack developer · Back end</p>
      <p className="text-neutral-600 dark:text-neutral-400">
        Depok, Indonesia · <LocalTime />
      </p>
    </div>

    <div className="mt-10 max-w-2xl space-y-4 text-lg leading-[1.75] text-pretty md:text-xl md:leading-[1.75]">
      <p>
        I build and maintain web applications for payments, HR, and operations, mostly with{" "}
        <TechChip name="Node.js" /> <TechChip name="Express.js" /> and <TechChip name="MySQL" />. I work at Kisel
        Group and freelance on projects like{" "}
        <Link to="/projects/15" className="link">Teras Rimba</Link>.
      </p>
      <p className="text-neutral-600 dark:text-neutral-400">
        2+ years, 30+ software projects, with a focus on data integrity and production reliability.
      </p>
    </div>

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
