export type JourneyItem = {
    organization: string;
    role: string;
    date: string;
    points: string[];
};

// Same order and wording as the CV. Keep in sync with public/files/CV_DANY_SENTIANA.pdf.
export const journeyData: JourneyItem[] = [
    {
        organization: "Kisel Group",
        role: "Full-stack Web Developer",
        date: "Jul 2024 – Present",
        points: [
            "Fixed application logic and SQL queries in the BayarAja payment platform, eliminating a recurring month-end issue that generated hundreds of duplicate records.",
            "Prevented crashes during concurrent report requests by limiting how many rows each request retrieved from datasets containing millions of records.",
            "Manage releases and monitor Node.js applications on self-hosted servers.",
        ],
    },
    {
        organization: "Freelance",
        role: "Full-stack Developer",
        date: "Jun 2026 – Present",
        points: [
            "Build web applications, including Teras Rimba, with Next.js, TypeScript, Prisma, and PostgreSQL.",
            "Manage VPS deployments with Docker and Coolify and configure Cloudflare for client sites.",
        ],
    },
    {
        organization: "PT Lawencon International",
        role: "Full-stack Developer Trainee",
        date: "Mar 2024 – May 2024",
        points: [
            "Completed a hands-on training program in Java, object-oriented programming, PostgreSQL, and Spring fundamentals after passing a coding assessment.",
        ],
    },
    {
        organization: "PT Bisa Artifisial Indonesia",
        role: "Web Developer Intern",
        date: "Feb 2022 – Jul 2022",
        points: [
            "Extended a production application with Laravel, Bootstrap, and JavaScript. Implemented UI designs, integrated backend APIs, and fixed issues found during testing.",
        ],
    },
    {
        organization: "Universitas Pembangunan Nasional Veteran Jakarta",
        role: "Bachelor’s Degree in Information Systems",
        date: "Aug 2018 – Jan 2023",
        points: ["GPA 3.87/4.00."],
    },
];
