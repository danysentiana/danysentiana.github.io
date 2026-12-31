import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { featuredProjects, projects } from "@/data/projects";
import { useLanguage } from "@/hooks/useLanguage";

const imageSizes = "(min-width: 96rem) 584px, (min-width: 72rem) 520px, (min-width: 48rem) 50vw, calc(100vw - 3rem)";

const Work = () => {
  const { t } = useLanguage();

  return (
    <section id="work" className="shell pb-24 md:pb-32">
      <h2 className="outline-title">{t.selectedWork}</h2>
      <ul className="mt-6 grid gap-x-8 gap-y-12 md:mt-8 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <li key={project.id} className="reveal">
            <ProjectCard {...project} imageSizes={imageSizes} />
          </li>
        ))}
      </ul>
      <Link to="/projects" className="link label mt-12 inline-flex items-center gap-1.5 md:text-sm">
        {t.allProjectsCount(projects.length)} <ArrowRight className="size-3.5" aria-hidden="true" />
      </Link>
    </section>
  );
};

export default Work;
