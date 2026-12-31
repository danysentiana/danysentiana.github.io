import marissaImage from "@/assets/projects/marissa.webp";
import bayarajaImage from "@/assets/projects/bayaraja.webp";
import rakitWeb from "@/assets/projects/rakit-web.webp";
import coopinImage from "@/assets/projects/coopin.webp";
import kutImage from "@/assets/projects/kinarya-tech.webp";
import kamilaImage from "@/assets/projects/kamila.webp";
import bisaDesignImage from "@/assets/projects/bisa-design.webp";
import stobarImage from "@/assets/projects/stobar.webp";
import trastImage from "@/assets/projects/trast.webp";
import fmcImage from "@/assets/projects/fmc.webp";
import pmImage from "@/assets/projects/pm.webp";
import itPortalImage from "@/assets/projects/it-portal.webp";
import diraImage from "@/assets/projects/dira.webp";
import terasRimbaImage from "@/assets/projects/teras-rimba.webp";
import bukuBantuImage from "@/assets/projects/buku-bantu.webp";

const categories = ["Payments & Finance", "HR", "Operations", "Websites"] as const;

export interface Project {
  id: number;
  title: string;
  category: (typeof categories)[number];
  description: string;
  techStack: string[];
  image: string;
  link?: string;
  details: {
    images: string[];
    description?: string;
  };
}

// projects data
const projects: Project[] = [
  {
    id: 1,
    title: "IT Monitoring Portal",
    category: "Operations",
    description: "Internal IT ops dashboard that monitors service uptime and lets admins start/stop/restart services remotely — from the web UI or a Telegram bot.",
    techStack: ["Node.js", "Express", "MySQL", "Knex.js", "Socket.IO", "EJS"],
    image: itPortalImage,
    details: {
      images: [itPortalImage],
      description: "A Node.js/Express admin portal for an internal IT team to monitor a fleet of hosted services (HTTP/port reachability checks polled every 60s) and control them remotely over SSH (pm2 or raw port-based processes). Beyond the dashboard, it ships a Telegram bot as a second control surface — service status, start/stop/restart, ping/telnet diagnostics — plus down/up alerting, a DB-backed activity log, network diagnostic tools, and PDF/analytics reporting.",
    },
  },
  {
    id: 2,
    title: "[Rakit] Website Profile",
    category: "Websites",
    description: "A company profile website, built to showcase services, contact info, and key company details.",
    techStack: ["Node.js", "Express", "Bootstrap", "MySQL"],
    image: rakitWeb,
    link: "http://www.rakitaja.com/",
    details: {
      images: [rakitWeb],
    },
  },
  {
    id: 3,
    title: "BayarAja",
    category: "Payments & Finance",
    description: "Node.js/Express back-office admin for a mobile airtime/PPOB top-up distribution network — manages stock allocation, deposits, and multi-level approvals.",
    techStack: ["Express", "Node.js", "Bootstrap", "MySQL"],
    image: bayarajaImage,
    details: {
      images: [bayarajaImage],
      description: "BayarAja Web Admin is an internal back-office system for a telecom top-up (pulsa/PPOB) distribution business. It tracks inventory and stock allocation across outlets and clusters, manages deposit/saldo (balance) transactions, runs multi-step approval workflows for stock and payment reconciliation, and exports operational reports to Excel/PDF. I fixed application logic and SQL queries behind a recurring month-end issue that generated hundreds of duplicate records.",
    },
  },
  {
    id: 4,
    title: "Marissa",
    category: "HR",
    description: "Full-featured HRIS for an Indonesian company: attendance, leave, payroll, KPI, and approval workflows for HR and employees.",
    techStack: ["Laravel", "Bootstrap", "MySQL"],
    image: marissaImage,
    details: {
      images: [marissaImage],
      description: "A large-scale Laravel HR Information System covering the employee lifecycle: attendance/clock-in via a mobile API, leave and overtime requests, payroll generation (including BPJS, THR, incentives), KPI scoring, exit clearance/termination processing, and social assistance (bansos) tracking. It serves both an admin/HR web panel (500+ routes) and a companion mobile app authenticated via API tokens. Built as an internal operations tool, not a public product, with heavy Indonesian-language domain terminology (Karyawan, Cuti, Absensi, Jabatan) throughout.",
    },
  },
  {
    id: 5,
    title: "Dira",
    category: "Operations",
    description: "Internal helpdesk/ticketing admin panel for company employees to log, route, and track support tickets by division and topic.",
    techStack: ["Node.js", "Express", "EJS", "MySQL", "JWT", "ExcelJS"],
    image: diraImage,
    details: {
      images: [diraImage],
      description: "Node.js/Express admin web app for internal IT/helpdesk ticket management. Employees log in against an HR employee table, then create, monitor, and update support tickets tied to division/topic/PIC reference data, with Excel export of incoming-ticket reports and WhatsApp alerts on new tickets. Master-data setup screens (topic, subject, division, PIC, FAQ) round out the admin scope.",
    },
  },
  {
    id: 6,
    title: "[Rakit] Coopin",
    category: "Payments & Finance",
    description: "A dashboard for managing cooperative activities, including member data, transactions, reports, etc.",
    techStack: ["Node.js", "Express", "Bootstrap", "MySQL"],
    image: coopinImage,
    details: {
      images: [coopinImage],
    },
  },
  {
    id: 7,
    title: "[Rakit] Trast",
    category: "Operations",
    description: "A management system for drivers, vehicles, users, and car pooling operations",
    techStack: ["Node.js", "Express", "Bootstrap", "MySQL"],
    image: trastImage,
    details: {
      images: [trastImage],
    },
  },
  {
    id: 8,
    title: "Kinarya Tech Company Profile",
    category: "Websites",
    description: "Node.js/Express company-profile site for IT & telco firm KUT — landing, portfolio, pricing, blog pages.",
    techStack: ["Node.js", "Express", "Bootstrap", "MySQL"],
    image: kutImage,
    details: {
      images: [kutImage],
      description: "Server-rendered company profile website for KUT, an IT/telco services company (web dev, network monitoring, telco infrastructure, mobile apps, repeater solutions). Built with Express and EJS templating, MySQL via Knex for data, and a REST-ish JSON API layer for dynamic content like the portfolio grid. Scope covers the public marketing site plus lightweight account flows (password reset/change) and JWT-based auth for those flows.",
    },
  },
  {
    id: 9,
    title: "Kamila",
    category: "HR",
    description: "A web based HRIS dashboard for managing employees, payroll, and other HR activities.",
    techStack: ["Node.js", "Express", "Bootstrap", "MySQL"],
    image: kamilaImage,
    details: {
      images: [kamilaImage],
    },
  },
  {
    id: 10,
    title: "Stobar (Thesis Project)",
    category: "Operations",
    description: "A stock management system for retail stores, built to track inventory and manage stock levels.",
    techStack: ["PHP", "JavaScript", "Bootstrap", "MySQL"],
    image: stobarImage,
    link: "https://gitlab.com/dsentiana/stobar",
    details: {
      images: [stobarImage],
    },
  },
  {
    id: 11,
    title: "Bisa Design",
    category: "Websites",
    description: "An online design learning platform, certification, and publishing features for aspiring designers.",
    techStack: ["Laravel", "JavaScript", "Bootstrap"],
    image: bisaDesignImage,
    link: "https://bisa.design/",
    details: {
      images: [bisaDesignImage],
    },
  },
  {
    id: 12,
    title: "FMC",
    category: "Operations",
    description: "A dashboard for managing regional activities, including member data, transactions, reports, etc.",
    techStack: ["Node.js", "Express", "Bootstrap", "MySQL"],
    image: fmcImage,
    details: {
      images: [fmcImage],
    },
  },
  {
    id: 13,
    title: "Project Management",
    category: "Operations",
    description: "A management system for project management, including member data, transactions, reports, etc.",
    techStack: ["Laravel", "JavaScript", "Bootstrap"],
    image: pmImage,
    details: {
      images: [pmImage],
    },
  },
  {
    id: 14,
    title: "Buku Bantu",
    category: "Payments & Finance",
    description: "Back-office web app for a savings & loan cooperative — digitizes loan origination, two-level approval, disbursement, and settlement.",
    techStack: ["Node.js", "Express", "EJS", "MySQL", "Knex.js", "JWT", "ExcelJS"],
    image: bukuBantuImage,
    details: {
      images: [bukuBantuImage],
      description: "MyKisel Buku Bantu is an internal Node.js/Express admin system for Kisel, a savings and loan cooperative (Koperasi Simpan Pinjam). It replaces manual spreadsheet and email-based loan processing with a structured workflow covering cooperation agreement (PKS) setup, loan creation with auto-calculated installments/interest/fees, batch grouping, two-level Manager/GM approval, fund disbursement, and settlement — plus Excel-exportable reporting. Built as a full CRUD system on top of MySQL with JWT auth and role-based access for admin, manager, and general manager roles.",
    },
  },
  {
    id: 15,
    title: "Teras Rimba",
    category: "Websites",
    description: "Bilingual website for a village forest conservation program in Central Kalimantan, covering its landscape, publications, and partnership inquiries.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    image: terasRimbaImage,
    link: "https://terasrimba.com/",
    details: {
      images: [terasRimbaImage],
      description: "Teras Rimba supports community-based village forest management in Central Kalimantan, Indonesia. The site presents its programs, 15-year roadmap, publications, and trust center in English and Indonesian, and gives partners a way to request the investor deck or start an inquiry. I took part in client meetings, development, and deployment.",
    },
  },
];

const featuredIds = [3, 15, 1, 14];

const featuredProjects = featuredIds.flatMap((id) => projects.filter((project) => project.id === id));

const projectGroups = categories.map((category) => ({
  category,
  // Featured projects lead their group.
  items: [...featuredProjects, ...projects.filter((project) => !featuredIds.includes(project.id))].filter(
    (project) => project.category === category
  ),
}));

// Same order as the Projects page, for the "next project" link.
const orderedProjects = projectGroups.flatMap((group) => group.items);

export { projects, featuredProjects, projectGroups, orderedProjects };
