export type JourneyItem = {
    organization: string;
    role: string;
    date: string;
    points: string[];
};

// Same order and wording as the CV. Keep in sync with public/files/CV_DANY_SENTIANA.pdf.
const en: JourneyItem[] = [
    {
        organization: "Kisel Group",
        role: "Full-stack Web Developer",
        date: "Jul 2024 – Present",
        points: [
            "Define requirements with clients, analysts, technical leads, and UI/UX designers. Implement changes live during client meetings to get immediate feedback.",
            "Fixed application logic and SQL queries in the BayarAja payment platform, eliminating a recurring month-end issue that generated hundreds of duplicate records.",
            "Stopped out-of-memory crashes in BayarAja by paginating queries over millions of records. Pages that used to hang now open in about one second.",
            "Manage releases and monitor Node.js applications on self-hosted servers with PM2.",
        ],
    },
    {
        organization: "Freelance",
        role: "Full-stack Developer",
        date: "Jun 2026 – Present",
        points: [
            "Built Teras Rimba, a bilingual website for a forest conservation program, with one colleague, from client meetings through development and launch.",
            "Build web applications with Next.js, TypeScript, Prisma, and PostgreSQL. Manage VPS deployments with Docker and Coolify and configure Cloudflare for client sites.",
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

const id: JourneyItem[] = [
    {
        organization: "Kisel Group",
        role: "Full-stack Web Developer",
        date: "Jul 2024 – Sekarang",
        points: [
            "Menentukan kebutuhan bersama klien, analis, technical lead, dan desainer UI/UX. Menerapkan perubahan langsung saat meeting dengan klien supaya cepat mendapat masukan.",
            "Memperbaiki logika aplikasi dan query SQL di platform pembayaran BayarAja, sehingga masalah akhir bulan yang menghasilkan ratusan data ganda tidak terjadi lagi.",
            "Menghentikan crash karena kehabisan memori di BayarAja dengan menambahkan pagination pada query berisi jutaan baris. Halaman yang dulu macet sekarang terbuka dalam sekitar satu detik.",
            "Mengelola rilis dan memantau aplikasi Node.js di server yang dikelola sendiri dengan PM2.",
        ],
    },
    {
        organization: "Freelance",
        role: "Full-stack Developer",
        date: "Jun 2026 – Sekarang",
        points: [
            "Membangun Teras Rimba, website dua bahasa untuk program konservasi hutan, bersama seorang rekan, dari pertemuan dengan klien sampai rilis.",
            "Membangun aplikasi web dengan Next.js, TypeScript, Prisma, dan PostgreSQL. Mengelola deployment VPS dengan Docker dan Coolify, serta mengatur Cloudflare untuk situs klien.",
        ],
    },
    {
        organization: "PT Lawencon International",
        role: "Full-stack Developer Trainee",
        date: "Mar 2024 – Mei 2024",
        points: [
            "Menyelesaikan pelatihan praktik Java, pemrograman berorientasi objek, PostgreSQL, dan dasar Spring setelah lulus tes coding.",
        ],
    },
    {
        organization: "PT Bisa Artifisial Indonesia",
        role: "Web Developer Intern",
        date: "Feb 2022 – Jul 2022",
        points: [
            "Mengembangkan aplikasi yang sudah berjalan dengan Laravel, Bootstrap, dan JavaScript. Menerapkan desain UI, menghubungkan API back end, dan memperbaiki masalah yang ditemukan saat pengujian.",
        ],
    },
    {
        organization: "Universitas Pembangunan Nasional Veteran Jakarta",
        role: "Sarjana Sistem Informasi",
        date: "Agu 2018 – Jan 2023",
        points: ["IPK 3,87/4,00."],
    },
];

export const journeyData = { en, id };
