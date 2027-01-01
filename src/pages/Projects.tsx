import GitHubCalendar from "@/components/GitHubCalendar";
import LyingDog from "@/components/LyingDog";
import PetFriends from "@/components/PetFriends";
import ProjectCard from "@/components/ProjectCard";
import { projectGroups } from "@/data/projects";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useLanguage } from "@/hooks/useLanguage";

const imageSizes = "(min-width: 64rem) 381px, (min-width: 40rem) 50vw, calc(100vw - 3rem)";

const Projects = () => {
  const { t } = useLanguage();
  usePageTitle(t.menu.projects);

  return (
  <div className="shell pt-12 pb-20 md:pt-20 md:pb-28">
    <h1 className="page-title">
      <span className="relative inline-block">
        {t.menu.projects}
        <LyingDog className="absolute right-0 bottom-[calc(100%-0.055em)] w-[max(0.45em,2.25rem)]" />
      </span>
    </h1>
    <p className="copy mt-4 max-w-2xl">{t.projectsIntro}</p>

    {projectGroups.map(({ category, items }) => (
      <section key={category} className="mt-20 md:mt-24">
        <h2 className="outline-title">{t.categories[category]}</h2>
        <ul className="mt-6 grid gap-x-7 gap-y-12 sm:grid-cols-2 md:mt-8 lg:grid-cols-3">
          {items.map((project) => (
            <li key={project.id} className="reveal">
              <ProjectCard {...project} imageSizes={imageSizes} />
            </li>
          ))}
        </ul>
      </section>
    ))}

    <div className="relative mt-24">
      <PetFriends className="absolute right-8 bottom-full" />
      <GitHubCalendar username="danysentiana" />
    </div>
  </div>
  );
};

export default Projects;
