import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import CaseStudy from "@/components/CaseStudy";
import TechTags from "@/components/TechTags";
import { detailedProjects, projects } from "@/data/projects";
import { localizeProject } from "@/data/projects.id";
import { projectSrcSet } from "@/lib/projectImage";
import { usePageTitle } from "@/hooks/usePageTitle";
import NotFound from "@/pages/NotFound";
import { useLanguage } from "@/hooks/useLanguage";

const ProjectDetail = () => {
  const { id } = useParams();
  const { language, t } = useLanguage();
  const index = detailedProjects.findIndex((p) => p.id === Number(id));
  usePageTitle(detailedProjects[index]?.title ?? t.projectNotFound);

  if (index === -1) {
    const exists = projects.some((p) => p.id === Number(id));
    return exists ? <Navigate to="/projects" replace /> : <NotFound project />;
  }

  const { title, category, description, techStack, link, details } = localizeProject(detailedProjects[index], language);
  const next = detailedProjects[(index + 1) % detailedProjects.length];

  return (
    <article className="shell pt-8 pb-20 md:pt-14 md:pb-28">
      <Link
        to="/projects"
        className="label inline-flex items-center gap-1.5 text-neutral-600 transition-colors hover:text-foreground dark:text-neutral-400"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" /> {t.allProjects}
      </Link>

      <h1 className="page-title mt-6">{title}</h1>
      <p className="label mt-3 text-neutral-600 dark:text-neutral-400">{t.categories[category]}</p>

      <div className="mt-8 space-y-4 md:mt-10">
        {details.images.map((image, i) => (
          <img
            key={image}
            sizes="(min-width: 96rem) 1200px, (min-width: 72rem) 1072px, calc(100vw - 3rem)"
            srcSet={projectSrcSet(image)}
            src={image}
            alt={t.screenshot(title, i + 1)}
            width={1413}
            height={764}
            className="h-auto w-full rounded-lg border"
          />
        ))}
      </div>

      <div className="mt-10 max-w-2xl space-y-5">
        <p className="text-xl leading-relaxed">{description}</p>
        {details.description && <p className="copy">{details.description}</p>}
        <TechTags items={techStack} />
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="link label inline-flex items-center gap-1.5 pt-2 md:text-sm">
            {t.visitSite} <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      {details.caseStudies?.map((study) => <CaseStudy key={study.title} {...study} />)}

      <Link to={`/projects/${next.id}`} className="group mt-20 block border-t pt-7">
        <span className="label text-neutral-600 dark:text-neutral-400">{t.nextProject}</span>
        <span className="mt-1 flex items-center gap-3 font-bebas text-4xl leading-none md:text-5xl">
          {next.title}
          <ArrowRight className="size-7 shrink-0 transition-[translate,color] group-hover:translate-x-1 group-hover:text-brand" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
};

export default ProjectDetail;
