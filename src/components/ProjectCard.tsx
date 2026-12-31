import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";

type ProjectCardProps = Pick<Project, "id" | "title" | "description" | "image">;

const ProjectCard = ({ id, title, description, image }: ProjectCardProps) => (
  <Link to={`/projects/${id}`} className="group block">
    <img
      src={image}
      alt=""
      width={1413}
      height={764}
      loading="lazy"
      decoding="async"
      className="aspect-[1413/764] w-full rounded-lg border object-cover"
    />
    <h3 className="mt-4 text-xl font-semibold decoration-brand decoration-2 underline-offset-4 group-hover:underline">{title}</h3>
    <p className="mt-1 line-clamp-3 leading-relaxed text-neutral-600 dark:text-neutral-400">{description}</p>
  </Link>
);

export default ProjectCard;
