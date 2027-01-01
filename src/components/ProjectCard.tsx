import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { hasDetailPage, type Project } from "@/data/projects";
import { localizeProject } from "@/data/projects.id";
import { projectSrcSet } from "@/lib/projectImage";
import { useLanguage } from "@/hooks/useLanguage";

type ProjectCardProps = Project & {
  /** Width of the image in the layout, for the img `sizes` attribute. */
  imageSizes: string;
};

const ProjectCard = ({ imageSizes, ...project }: ProjectCardProps) => {
  const { language, t } = useLanguage();
  const { id, title, description, image, link, details } = localizeProject(project, language);
  const detailPage = hasDetailPage(project);
  const external = !detailPage && link;

  const content = (
    <>
      <img
        loading="lazy"
        sizes={imageSizes}
        srcSet={projectSrcSet(image)}
        src={image}
        alt=""
        width={1413}
        height={764}
        decoding="async"
        className="aspect-[1413/764] w-full rounded-lg border object-cover"
      />
      <h3 className="mt-4 text-xl font-semibold">
        <span className="decoration-brand decoration-2 underline-offset-4 group-hover:underline">{title}</span>
        {external && <ArrowUpRight className="ml-1 inline size-4" aria-label={t.newTab} />}
      </h3>
      <p className="mt-1 line-clamp-3 leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>
      {details.caseStudies && <p className="label mt-3 text-brand">{t.caseStudy}</p>}
    </>
  );

  if (detailPage) return <Link to={`/projects/${id}`} className="group block" data-cursor-label={t.view}>{content}</Link>;
  if (external) return <a href={link} target="_blank" rel="noopener noreferrer" className="group block" data-cursor-label={t.open}>{content}</a>;
  return <div>{content}</div>;
};

export default ProjectCard;
