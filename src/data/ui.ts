/** Interface text. TypeScript reports any text missing from the Indonesian version. */
const en = {
  switchLanguage: { label: "ID", description: "Ganti ke Bahasa Indonesia", lang: "id" },
  toggleTheme: "Toggle theme",
  home: "home",
  mainMenu: "Main",
  menu: { projects: "Projects", experience: "Experience", contact: "Contact" },
  backToTop: "Back to top",
  close: "Close",
  newTab: "(opens in a new tab)",

  hero: {
    role: "Full-stack developer, back end focus",
    headline: "I build and fix the back end of payment, HR, and operations systems.",
    downloadCv: "Download CV",
  },
  selectedWork: "Selected work",
  allProjectsCount: (count: number) => `All ${count} projects`,
  stack: "Stack",
  contactIntro: "Have a project or a role in mind? Send me a message and I'll get back to you by email.",

  projectsIntro: "Mostly internal systems: payments, HR, lending, and operations tools.",
  categories: {
    "Payments & Finance": "Payments & Finance",
    HR: "HR",
    Operations: "Operations",
    Websites: "Websites",
  },
  techGroups: {
    Languages: "Languages",
    "Back end": "Back end",
    "Front end": "Front end",
    Data: "Data",
    Tools: "Tools",
  },
  allProjects: "All projects",
  nextProject: "Next project",
  visitSite: "Visit live site",
  screenshot: (title: string, number: number) => `${title} screenshot ${number}`,
  caseStudy: "Case study",
  simplifiedCode: "Simplified example, not the production code.",

  pageNotFound: "Page not found",
  projectNotFound: "Project not found",
  notFoundHint: "The link may be old or mistyped.",
  seeAllProjects: "See all projects",

  form: {
    open: "Send Message",
    title: "Let's talk",
    sentTitle: "Message sent",
    sentText: "Thanks for writing. I'll reply by email.",
    description: "Contact form with name, email, and message.",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    message: "Message",
    messagePlaceholder: "What would you like to build or fix?",
    error: (email: string) => `Your message wasn't sent. Check the fields and try again, or write to ${email}.`,
    replyNote: "I'll reply by email.",
    send: "Send message",
    sending: "Sending...",
  },

  calendar: {
    locale: "en-US",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    days: ["", "Mon", "", "Wed", "", "Fri", ""], // weeks start on Sunday
    onDay: (count: number, date: string) =>
      count === 0 ? `No contributions on ${date}` : `${count} contribution${count !== 1 ? "s" : ""} on ${date}`,
    total: (count: number) => `${count} contributions in the last year`,
    title: "GitHub Contribution Activity",
    viewOnGitHub: (username: string) => `View @${username} on GitHub →`,
    less: "Less",
    more: "More",
    activeDays: (count: number) => `${count} active days`,
  },
};

export type UiText = typeof en;

const id: UiText = {
  switchLanguage: { label: "EN", description: "Switch to English", lang: "en" },
  toggleTheme: "Ganti tema",
  home: "beranda",
  mainMenu: "Utama",
  menu: { projects: "Proyek", experience: "Pengalaman", contact: "Kontak" },
  backToTop: "Kembali ke atas",
  close: "Tutup",
  newTab: "(buka di tab baru)",

  hero: {
    role: "Full-stack developer, fokus back end",
    headline: "Saya membangun dan memperbaiki back end sistem pembayaran, HR, dan operasional.",
    downloadCv: "Unduh CV",
  },
  selectedWork: "Proyek pilihan",
  allProjectsCount: (count) => `Semua ${count} proyek`,
  stack: "Teknologi",
  contactIntro: "Punya proyek atau posisi yang cocok? Kirim pesan, nanti saya balas lewat email.",

  projectsIntro: "Sebagian besar sistem internal: pembayaran, HR, pinjaman, dan operasional.",
  categories: {
    "Payments & Finance": "Pembayaran & Keuangan",
    HR: "HR",
    Operations: "Operasional",
    Websites: "Website",
  },
  techGroups: {
    Languages: "Bahasa",
    "Back end": "Back end",
    "Front end": "Front end",
    Data: "Data",
    Tools: "Alat",
  },
  allProjects: "Semua proyek",
  nextProject: "Proyek berikutnya",
  visitSite: "Kunjungi situs",
  screenshot: (title, number) => `Tangkapan layar ${title} ${number}`,
  caseStudy: "Studi kasus",
  simplifiedCode: "Contoh yang disederhanakan, bukan kode produksi.",

  pageNotFound: "Halaman tidak ditemukan",
  projectNotFound: "Proyek tidak ditemukan",
  notFoundHint: "Tautannya mungkin sudah lama atau salah ketik.",
  seeAllProjects: "Lihat semua proyek",

  form: {
    open: "Kirim Pesan",
    title: "Mari ngobrol",
    sentTitle: "Pesan terkirim",
    sentText: "Terima kasih sudah menulis. Saya akan membalas lewat email.",
    description: "Formulir kontak berisi nama, email, dan pesan.",
    name: "Nama",
    namePlaceholder: "Nama Anda",
    email: "Email",
    emailPlaceholder: "anda@perusahaan.com",
    message: "Pesan",
    messagePlaceholder: "Apa yang ingin Anda bangun atau perbaiki?",
    error: (email) => `Pesan belum terkirim. Periksa isian lalu coba lagi, atau tulis ke ${email}.`,
    replyNote: "Saya balas lewat email.",
    send: "Kirim pesan",
    sending: "Mengirim...",
  },

  calendar: {
    locale: "id-ID",
    months: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
    days: ["", "Sen", "", "Rab", "", "Jum", ""],
    onDay: (count, date) => (count === 0 ? `Tidak ada kontribusi pada ${date}` : `${count} kontribusi pada ${date}`),
    total: (count) => `${count} kontribusi dalam setahun terakhir`,
    title: "Aktivitas Kontribusi GitHub",
    viewOnGitHub: (username) => `Lihat @${username} di GitHub →`,
    less: "Sedikit",
    more: "Banyak",
    activeDays: (count) => `${count} hari aktif`,
  },
};

export const ui = { en, id };
