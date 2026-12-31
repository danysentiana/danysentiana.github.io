import { Link } from "react-router-dom";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useLanguage } from "@/hooks/useLanguage";

const NotFound = ({ project = false }: { project?: boolean }) => {
  const { t } = useLanguage();
  const title = project ? t.projectNotFound : t.pageNotFound;
  usePageTitle(title);

  return (
  <section className="shell pt-12 pb-20 md:pt-20">
    <h1 className="page-title">{title}</h1>
    <p className="copy mt-4">{t.notFoundHint}</p>
    <Link to="/projects" className="link label mt-8 inline-block md:text-sm">{t.seeAllProjects}</Link>
  </section>
  );
};

export default NotFound;
