import marissaImage from "@/assets/projects/marissa.webp";
import marissaDashboard from "@/assets/projects/marissa-dashboard.webp";
import marissaAttendance from "@/assets/projects/marissa-attendance.webp";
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
import terasRimbaPrograms from "@/assets/projects/teras-rimba-programs.webp";
import terasRimbaPublications from "@/assets/projects/teras-rimba-publications.webp";
import bukuBantuImage from "@/assets/projects/buku-bantu.webp";

const categories = ["Payments & Finance", "HR", "Operations", "Websites"] as const;

export interface CaseStudy {
  title: string;
  sections: { label: string; text: string }[];
  /** Steps shown as a row of connected boxes. */
  flow?: { title: string; note: string }[];
  /** Simplified code, shown side by side. */
  comparison?: { label: string; code: string }[];
}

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
    /** One per image, shown under the gallery. */
    captions?: string[];
    description?: string;
    caseStudies?: CaseStudy[];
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
      description: "A Node.js/Express admin portal for an internal IT team to monitor hosted services (HTTP/port reachability checks polled every 60s) and control them remotely over SSH (pm2 or raw port-based processes). Beyond the dashboard, it ships a Telegram bot as a second control surface — service status, start/stop/restart, ping/telnet diagnostics — plus down/up alerting, a DB-backed activity log, network diagnostic tools, and PDF/analytics reporting.",
      caseStudies: [
        {
          title: "Knowing when a service goes down",
          sections: [
            {
              label: "Need",
              text: "The IT team needed one place to see which services were running and which were down.",
            },
            {
              label: "My part",
              text: "I developed the web portal and its Telegram bot.",
            },
            {
              label: "Why Telegram",
              text: "Alerts reach the team in a chat instead of waiting for someone to open the dashboard. The same bot can list the registered services and start or restart them, so a response doesn't need the web portal.",
            },
            {
              label: "Access",
              text: "The portal can restart live services, so it is only reachable internally. It takes both VPN access, set up by the infrastructure team, and a login. Only a few people I have given access can send commands to the bot. Everyone else just sees the notifications.",
            },
            {
              label: "Today",
              text: "It monitors 4 services, and more are being registered.",
            },
          ],
          flow: [
            { title: "Check", note: "The portal checks each service every 60 seconds" },
            { title: "Alert", note: "The Telegram bot reports a service that goes down" },
            { title: "Act", note: "Restart it from the chat or the portal" },
            { title: "Log", note: "The action is saved in the activity log" },
          ],
        },
      ],
    },
  },
  {
    id: 2,
    title: "[Rakit] Website Profile",
    category: "Websites",
    description: "A company profile website, built to showcase services, contact info, and key company details.",
    techStack: ["Node.js", "Express", "Bootstrap", "MySQL"],
    image: rakitWeb,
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
      description: "BayarAja Web Admin is an internal back-office system for a telecom top-up (pulsa/PPOB) distribution business. It tracks inventory and stock allocation across outlets and clusters, manages deposit/saldo (balance) transactions, runs multi-step approval workflows for stock and payment reconciliation, and exports operational reports to Excel/PDF.",
      caseStudies: [
        {
          title: "Hundreds of duplicates at every month-end",
          sections: [
            {
              label: "Problem",
              text: "When I joined, a recurring month-end issue was creating hundreds of duplicate records. Several developers, including me, had to deal with the fallout.",
            },
            {
              label: "Cause",
              text: "The first explanation was that the databases were hosted separately. I traced the code and found two gaps. One action inserted rows into several tables without a transaction, so an error partway through could leave some rows behind. And nothing stopped the same data from being saved twice, for example after a repeated click or a dropped connection.",
            },
            {
              label: "Fix",
              text: "I grouped the related inserts into one transaction, so either all of them are saved or none are, and enforced uniqueness so the same record can't be stored twice. I also reworked the application logic and SQL queries around it.",
            },
            {
              label: "Result",
              text: "The duplicates have not come back since the fix.",
            },
          ],
          comparison: [
            {
              label: "Before",
              code: "INSERT INTO table_a ...; -- saved\nINSERT INTO table_b ...; -- fails\n\n-- submitted again\nINSERT INTO table_a ...; -- saved twice",
            },
            {
              label: "After",
              code: "START TRANSACTION;\nINSERT INTO table_a ...;\nINSERT INTO table_b ...; -- fails\nROLLBACK; -- nothing is saved\n-- submitted again: saved once",
            },
          ],
        },
        {
          title: "Pages that took the service down",
          sections: [
            {
              label: "Problem",
              text: "The service often ran out of memory and went down. Some pages took a very long time to load, even for one user.",
            },
            {
              label: "Cause",
              text: "Several pages loaded their data without a limit, using queries that also joined quite a few other tables. A single request could pull hundreds of thousands of rows into memory, sometimes 1 to 2 million, and a few people opening those pages at once would multiply that.",
            },
            {
              label: "Fix",
              text: "I added pagination, so each request only loads one page of rows. As a safety net, I also set PM2 to restart the service when its memory use gets close to the limit.",
            },
            {
              label: "Result",
              text: "The service has not gone down from running out of memory since. Pages that used to hang now open in about a second. One list, for example, joins several tables and loads 10 of its 25,000+ rows at a time.",
            },
          ],
          comparison: [
            { label: "Before", code: "SELECT * FROM table_a a\nJOIN table_b b ON b.a_id = a.id\nJOIN table_c c ON c.a_id = a.id;\n-- ...and more tables\n-- up to 2 million rows per request" },
            { label: "After", code: "SELECT * FROM table_a a\nJOIN table_b b ON b.a_id = a.id\nJOIN table_c c ON c.a_id = a.id\n-- ...and more tables\nORDER BY a.id LIMIT ? OFFSET ?;\n-- one page per request" },
          ],
        },
      ],
    },
  },
  {
    id: 4,
    title: "Marissa",
    category: "HR",
    description: "Full-featured HRIS for an Indonesian company: attendance, leave, payroll, KPI, and approval workflows for HR and employees.",
    techStack: ["Node.js", "Express", "Laravel", "MySQL"],
    image: marissaImage,
    details: {
      images: [marissaImage, marissaDashboard, marissaAttendance],
      captions: [
        "The redesigned interface",
        "Dashboard with active employees per region",
        "Attendance report with filters and Excel export",
      ],
      description: "Marissa is an internal HR system that covers the employee lifecycle: attendance, leave and overtime requests, payroll (including BPJS, THR, and incentives), KPI scoring, and exit clearance. It has a web panel for HR and employees, and a companion mobile app. The original runs on Laravel, and I am rewriting it in Node.js and Express. The screens above are from the new version, with the data blurred.",
      caseStudies: [
        {
          title: "Rebuilding an HR system from Laravel to Node.js",
          sections: [
            {
              label: "Goal",
              text: "Move the system to Node.js and Express, and make it easier to use for every role, from employees to HR.",
            },
            {
              label: "My part",
              text: "I am doing the rewrite: moving files over from the old project, redeveloping the features, and testing them. I use AI to help rewrite the code.",
            },
            {
              label: "What changes",
              text: "Many menus and components get a simpler flow, and the interface has been redesigned with custom CSS instead of a UI framework, plus a few JavaScript libraries for widgets.",
            },
            {
              label: "Today",
              text: "The new version is still in development and close to finished.",
            },
          ],
        },
      ],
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
      caseStudies: [
        {
          title: "Moving a loan process off spreadsheets",
          sections: [
            {
              label: "Need",
              text: "The client wanted the whole Buku Bantu loan process digitized, from the first agreement to settlement. It ran on spreadsheets and email.",
            },
            {
              label: "My part",
              text: "I was the only developer. A colleague handled the UI/UX design and the analysis.",
            },
            {
              label: "Approach",
              text: "Each stage of the process became a step in the system. Installments, interest, and fees are calculated when a loan is created, and every loan passes two approvals before the money goes out.",
            },
            {
              label: "Access",
              text: "Admins, managers, and general managers each have their own role, so approvals stay with the people responsible for them.",
            },
          ],
          flow: [
            { title: "Agreement", note: "Set up the cooperation agreement" },
            { title: "Loan", note: "Installments, interest, and fees calculated" },
            { title: "Approval", note: "Manager, then general manager" },
            { title: "Disbursement", note: "Funds are released" },
            { title: "Settlement", note: "The loan is closed and reported" },
          ],
        },
      ],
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
      images: [terasRimbaImage, terasRimbaPrograms, terasRimbaPublications],
      captions: [
        "Main pages of the website",
        "The three core programs",
        "Publications with articles, reports, and a gallery",
      ],
      description: "Teras Rimba supports community-based village forest management in Central Kalimantan, Indonesia. The site presents its programs, 15-year roadmap, publications, and trust center in English and Indonesian, and gives partners a way to request the investor deck or start an inquiry. I took part in client meetings, development, and deployment.",
      caseStudies: [
        {
          title: "A first client, from meeting to launch",
          sections: [
            {
              label: "Need",
              text: "The client wanted a website led by strong visuals, for readers in Indonesia and abroad.",
            },
            {
              label: "My part",
              text: "I worked on it with a colleague, from client meetings through development to deployment.",
            },
            {
              label: "Hard part",
              text: "Requests kept coming as the site took shape. We built each one, showed it to the client, then improved it or took it out until they approved. The map, the Gemini-based translation, and the custom components took the most experimenting.",
            },
            {
              label: "Deployment",
              text: "It was our first project outside the office, so we also had to choose a VPS and set up the deployment and Cloudflare ourselves. That was new to us, and we learned it as we went.",
            },
            {
              label: "Result",
              text: "The site is live at terasrimba.com in English and Indonesian.",
            },
          ],
          flow: [
            { title: "Request", note: "The client asks for a change" },
            { title: "Build", note: "We make a working version" },
            { title: "Review", note: "Improve it or take it out" },
            { title: "Approve", note: "The client signs off" },
            { title: "Deploy", note: "To a VPS, behind Cloudflare" },
          ],
        },
      ],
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

/** Projects with only a one-line description have no detail page. */
const hasDetailPage = ({ details }: Project) => Boolean(details.description || details.caseStudies);

// Same order as the Projects page, for the "next project" link.
const detailedProjects = projectGroups.flatMap((group) => group.items).filter(hasDetailPage);

export { projects, featuredProjects, projectGroups, detailedProjects, hasDetailPage };
