import {
  siBootstrap, siClaude, siCloudflare, siDocker, siEjs, siExpress, siGit, siGo, siJavascript,
  siJquery, siLaravel, siMysql, siNextdotjs, siNodedotjs, siOpenjdk, siPm2, siPostgresql,
  siPrisma, siReact, siTailwindcss, siTypescript,
} from "simple-icons";

const icons: Record<string, string> = {
  JavaScript: siJavascript.path,
  TypeScript: siTypescript.path,
  Java: siOpenjdk.path,
  Go: siGo.path,
  "Node.js": siNodedotjs.path,
  Express: siExpress.path,
  "Express.js": siExpress.path,
  Laravel: siLaravel.path,
  MySQL: siMysql.path,
  PostgreSQL: siPostgresql.path,
  Prisma: siPrisma.path,
  React: siReact.path,
  "Next.js": siNextdotjs.path,
  EJS: siEjs.path,
  jQuery: siJquery.path,
  Bootstrap: siBootstrap.path,
  "Tailwind CSS": siTailwindcss.path,
  Git: siGit.path,
  Docker: siDocker.path,
  PM2: siPm2.path,
  Cloudflare: siCloudflare.path,
  "Claude Code": siClaude.path,
};

export const iconPath = (name: string): string | undefined => icons[name];

// Same skills as the CV. Keep in sync with public/files/CV_DANY_SENTIANA.pdf.
export const techGroups = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "Java", "Go", "SQL"] },
  { label: "Back end", items: ["Node.js", "Express.js", "Laravel", "REST APIs"] },
  { label: "Front end", items: ["React", "Next.js", "EJS", "jQuery", "Bootstrap", "Tailwind CSS"] },
  { label: "Data", items: ["MySQL", "PostgreSQL", "Prisma"] },
  { label: "Tools", items: ["Git", "Docker", "PM2", "Coolify", "Cloudflare", "SSH", "Claude Code", "GLM"] },
] as const;
