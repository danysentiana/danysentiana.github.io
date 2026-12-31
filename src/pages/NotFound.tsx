import { Link } from "react-router-dom";

const NotFound = ({ title = "Page not found" }: { title?: string }) => (
  <section className="shell pt-12 pb-20 md:pt-20">
    <h1 className="page-title">{title}</h1>
    <p className="copy mt-4">The link may be old or mistyped.</p>
    <Link to="/projects" className="link label mt-8 inline-block md:text-sm">See all projects</Link>
  </section>
);

export default NotFound;
