import GitHubCalendar from "@/components/GitHubCalendar";
import ProjectCard from "@/components/ProjectCard";
import { projectGroups } from "@/data/projects";
import { usePageTitle } from "@/hooks/usePageTitle";

const imageSizes = "(min-width: 64rem) 381px, (min-width: 40rem) 50vw, calc(100vw - 3rem)";

const Projects = () => {
  usePageTitle("Projects");

  return (
  <div className="shell pt-12 pb-20 md:pt-20 md:pb-28">
    <h1 className="page-title">Projects</h1>
    <p className="copy mt-4 max-w-2xl">Mostly internal systems: payments, HR, lending, and operations tools.</p>

    {projectGroups.map(({ category, items }) => (
      <section key={category} className="mt-20 md:mt-24">
        <h2 className="outline-title">{category}</h2>
        <ul className="mt-6 grid gap-x-7 gap-y-12 sm:grid-cols-2 md:mt-8 lg:grid-cols-3">
          {items.map((project) => (
            <li key={project.id} className="reveal">
              <ProjectCard {...project} imageSizes={imageSizes} />
            </li>
          ))}
        </ul>
      </section>
    ))}

    <div className="mt-24">
      <GitHubCalendar username="danysentiana" />
    </div>
  </div>
  );
};

export default Projects;
