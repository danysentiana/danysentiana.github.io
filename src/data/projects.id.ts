import type { Language } from "@/context/language";
import type { CaseStudy, Project } from "@/data/projects";

interface ProjectText {
  title?: string;
  description?: string;
  /** The longer text on the detail page. */
  details?: string;
  captions?: string[];
  caseStudies?: CaseStudy[];
}

/** Indonesian project text by project id. Anything left out stays in English. */
const indonesian: Record<number, ProjectText> = {
  1: {
    description: "Dashboard internal tim IT untuk memantau service dan menjalankan, menghentikan, atau me-restart service dari jarak jauh, lewat web atau bot Telegram.",
    details: "Portal admin Node.js/Express untuk tim IT internal. Portal ini memantau service dengan pengecekan HTTP/port setiap 60 detik dan mengendalikannya dari jarak jauh lewat SSH (pm2 atau proses berbasis port). Selain dashboard, ada bot Telegram untuk melihat status service, menjalankan start/stop/restart, dan diagnosis ping/telnet. Portal ini juga punya notifikasi saat service mati atau hidup lagi, log aktivitas di database, alat diagnosis jaringan, serta laporan PDF dan analitik.",
    caseStudies: [
      {
        title: "Tahu saat service mati",
        sections: [
          { label: "Kebutuhan", text: "Tim IT butuh satu tempat untuk melihat service mana yang berjalan dan mana yang mati." },
          { label: "Peran saya", text: "Saya mengembangkan portal web dan bot Telegram-nya." },
          { label: "Kenapa Telegram", text: "Notifikasi langsung masuk ke chat tim, tanpa menunggu ada yang membuka dashboard. Bot yang sama bisa menampilkan daftar service terdaftar, lalu menjalankan atau me-restart-nya, jadi penanganan tidak harus lewat portal web." },
          { label: "Akses", text: "Portal ini bisa me-restart service yang sedang dipakai, jadi hanya bisa dibuka dari jaringan internal. Pengguna harus punya akses VPN, yang disiapkan tim infrastruktur, dan login. Hanya beberapa orang yang saya beri akses yang bisa mengirim perintah ke bot. Yang lain hanya melihat notifikasinya." },
          { label: "Saat ini", text: "Portal ini memantau 4 service, dan service lain sedang didaftarkan." },
        ],
        flow: [
          { title: "Cek", note: "Portal mengecek setiap service tiap 60 detik" },
          { title: "Notifikasi", note: "Bot Telegram melaporkan service yang mati" },
          { title: "Tindakan", note: "Restart dari chat atau portal" },
          { title: "Log", note: "Tindakan tersimpan di log aktivitas" },
        ],
      },
    ],
  },
  2: { description: "Website profil perusahaan yang menampilkan layanan, kontak, dan informasi utama perusahaan." },
  3: {
    description: "Admin back-office Node.js/Express untuk jaringan distribusi pulsa dan PPOB: mengelola alokasi stok, deposit, dan persetujuan bertingkat.",
    details: "BayarAja Web Admin adalah sistem back-office internal untuk bisnis distribusi pulsa dan PPOB. Sistem ini mencatat stok dan alokasinya di seluruh outlet dan cluster, mengelola transaksi deposit dan saldo, menjalankan persetujuan bertahap untuk stok dan rekonsiliasi pembayaran, serta mengekspor laporan operasional ke Excel/PDF.",
    caseStudies: [
      {
        title: "Ratusan data ganda setiap akhir bulan",
        sections: [
          { label: "Masalah", text: "Saat saya bergabung, ada masalah yang berulang setiap akhir bulan dan menghasilkan ratusan data ganda. Beberapa developer, termasuk saya, harus membereskan dampaknya." },
          { label: "Penyebab", text: "Dugaan awalnya adalah letak database yang terpisah. Saya menelusuri kodenya dan menemukan dua celah. Satu aksi menyimpan data ke beberapa tabel tanpa transaction, jadi error di tengah proses bisa meninggalkan sebagian data. Selain itu, tidak ada yang mencegah data yang sama tersimpan dua kali, misalnya karena tombol diklik berulang atau koneksi terputus." },
          { label: "Solusi", text: "Saya menggabungkan proses simpan yang berkaitan ke dalam satu transaction, jadi semuanya tersimpan atau tidak sama sekali. Saya juga menerapkan aturan unik supaya data yang sama tidak bisa tersimpan dua kali, lalu merapikan logika aplikasi dan query SQL di sekitarnya." },
          { label: "Hasil", text: "Data ganda tidak pernah muncul lagi sejak perbaikan itu." },
        ],
        comparison: [
          { label: "Sebelum", code: "INSERT INTO table_a ...; -- tersimpan\nINSERT INTO table_b ...; -- gagal\n\n-- dikirim ulang\nINSERT INTO table_a ...; -- tersimpan 2x" },
          { label: "Sesudah", code: "START TRANSACTION;\nINSERT INTO table_a ...;\nINSERT INTO table_b ...; -- gagal\nROLLBACK; -- tidak ada yang tersimpan\n-- dikirim ulang: tersimpan sekali" },
        ],
      },
      {
        title: "Halaman yang membuat service mati",
        sections: [
          { label: "Masalah", text: "Service sering kehabisan memori lalu mati. Beberapa halaman sangat lama dibuka, bahkan untuk satu pengguna." },
          { label: "Penyebab", text: "Beberapa halaman memuat data tanpa batas, dengan query yang juga melakukan join ke cukup banyak tabel lain. Satu request bisa menarik ratusan ribu baris ke memori, kadang 1 sampai 2 juta, dan jumlahnya berlipat kalau beberapa orang membuka halaman itu bersamaan." },
          { label: "Solusi", text: "Saya menambahkan pagination, jadi setiap request hanya memuat satu halaman data. Sebagai pengaman, saya juga mengatur PM2 supaya me-restart service saat pemakaian memorinya mendekati batas." },
          { label: "Hasil", text: "Sejak itu service tidak pernah mati lagi karena kehabisan memori. Halaman yang dulu macet sekarang terbuka dalam sekitar satu detik. Salah satu daftar, misalnya, melakukan join ke beberapa tabel dan memuat 10 dari 25.000+ baris setiap kali dibuka." },
        ],
        comparison: [
          { label: "Sebelum", code: "SELECT * FROM table_a a\nJOIN table_b b ON b.a_id = a.id\nJOIN table_c c ON c.a_id = a.id;\n-- ...dan tabel lainnya\n-- sampai 2 juta baris per request" },
          { label: "Sesudah", code: "SELECT * FROM table_a a\nJOIN table_b b ON b.a_id = a.id\nJOIN table_c c ON c.a_id = a.id\n-- ...dan tabel lainnya\nORDER BY a.id LIMIT ? OFFSET ?;\n-- satu halaman per request" },
        ],
      },
    ],
  },
  4: {
    description: "HRIS lengkap untuk perusahaan Indonesia: absensi, cuti, penggajian, KPI, dan alur persetujuan untuk HR dan karyawan.",
    details: "Marissa adalah sistem HR internal yang mencakup seluruh siklus karyawan: absensi, pengajuan cuti dan lembur, penggajian (termasuk BPJS, THR, dan insentif), penilaian KPI, dan exit clearance. Ada panel web untuk HR dan karyawan, serta aplikasi mobile pendamping. Versi awalnya berjalan di Laravel, dan saya sedang menulis ulang sistem ini dengan Node.js dan Express. Tampilan di atas berasal dari versi baru, dengan data yang diburamkan.",
    captions: [
      "Tampilan yang didesain ulang",
      "Dashboard karyawan aktif per regional",
      "Laporan absensi dengan filter dan ekspor Excel",
    ],
    caseStudies: [
      {
        title: "Membangun ulang sistem HR dari Laravel ke Node.js",
        sections: [
          { label: "Tujuan", text: "Memindahkan sistem ke Node.js dan Express, sekaligus membuatnya lebih mudah dipakai oleh setiap peran, dari karyawan sampai HR." },
          { label: "Peran saya", text: "Saya mengerjakan rewrite-nya: memindahkan file dari project lama, mengembangkan ulang fiturnya, dan melakukan testing. Saya memanfaatkan AI untuk membantu menulis ulang kodenya." },
          { label: "Yang berubah", text: "Alur banyak menu dan komponen dibuat lebih sederhana, dan tampilannya didesain ulang dengan CSS buatan sendiri tanpa framework UI, ditambah beberapa library JavaScript untuk widget." },
          { label: "Saat ini", text: "Versi barunya masih dikembangkan dan hampir selesai." },
        ],
      },
    ],
  },
  5: {
    description: "Panel helpdesk internal bagi karyawan untuk mencatat, meneruskan, dan memantau tiket bantuan per divisi dan topik.",
    details: "Aplikasi web admin Node.js/Express untuk mengelola tiket IT/helpdesk internal. Karyawan login dengan data karyawan HR, lalu membuat, memantau, dan memperbarui tiket yang terhubung ke data divisi, topik, dan PIC. Laporan tiket masuk bisa diekspor ke Excel, dan tiket baru memicu notifikasi WhatsApp. Admin juga mengelola data master: topik, subjek, divisi, PIC, dan FAQ.",
  },
  6: { description: "Dashboard untuk mengelola kegiatan koperasi, termasuk data anggota, transaksi, dan laporan." },
  7: { description: "Sistem untuk mengelola pengemudi, kendaraan, pengguna, dan operasional car pooling." },
  8: {
    description: "Website profil perusahaan berbasis Node.js/Express untuk KUT, perusahaan IT dan telekomunikasi: halaman utama, portofolio, harga, dan blog.",
    details: "Website profil perusahaan yang dirender di server untuk KUT, perusahaan jasa IT dan telekomunikasi (pengembangan web, pemantauan jaringan, infrastruktur telekomunikasi, aplikasi mobile, dan solusi repeater). Dibangun dengan Express dan EJS, MySQL lewat Knex, serta API JSON untuk konten dinamis seperti daftar portofolio. Cakupannya meliputi situs publik dan fitur akun sederhana (reset dan ganti password) dengan autentikasi JWT.",
  },
  9: { description: "Dashboard HRIS berbasis web untuk mengelola karyawan, penggajian, dan kegiatan HR lainnya." },
  10: {
    title: "Stobar (Proyek Skripsi)",
    description: "Sistem manajemen stok untuk toko ritel, dibuat untuk mencatat inventaris dan mengelola jumlah stok.",
  },
  11: { description: "Platform belajar desain online dengan fitur sertifikasi dan publikasi karya untuk calon desainer." },
  12: { description: "Dashboard untuk mengelola kegiatan regional, termasuk data anggota, transaksi, dan laporan." },
  13: { description: "Sistem manajemen proyek, termasuk data anggota, transaksi, dan laporan." },
  14: {
    description: "Aplikasi web back-office untuk koperasi simpan pinjam yang mendigitalkan pengajuan pinjaman, persetujuan dua tingkat, pencairan, dan pelunasan.",
    details: "MyKisel Buku Bantu adalah sistem admin internal Node.js/Express untuk Kisel, sebuah koperasi simpan pinjam. Sistem ini menggantikan proses pinjaman lewat spreadsheet dan email dengan alur yang terstruktur: perjanjian kerja sama (PKS), pembuatan pinjaman dengan angsuran, bunga, dan biaya yang dihitung otomatis, pengelompokan batch, persetujuan dua tingkat oleh Manager dan GM, pencairan dana, pelunasan, dan laporan yang bisa diekspor ke Excel. Dibangun di atas MySQL dengan autentikasi JWT dan hak akses untuk admin, manager, dan general manager.",
    caseStudies: [
      {
        title: "Memindahkan proses pinjaman dari spreadsheet",
        sections: [
          { label: "Kebutuhan", text: "Klien ingin seluruh proses pinjaman Buku Bantu didigitalkan, dari perjanjian awal sampai pelunasan. Sebelumnya proses ini berjalan lewat spreadsheet dan email." },
          { label: "Peran saya", text: "Saya satu-satunya developer. Seorang rekan menangani desain UI/UX dan analisis." },
          { label: "Pendekatan", text: "Setiap tahap proses menjadi satu langkah di sistem. Angsuran, bunga, dan biaya dihitung saat pinjaman dibuat, dan setiap pinjaman melewati dua persetujuan sebelum dana keluar." },
          { label: "Akses", text: "Admin, manager, dan general manager punya peran masing-masing, jadi persetujuan tetap di tangan orang yang bertanggung jawab." },
        ],
        flow: [
          { title: "Perjanjian", note: "Perjanjian kerja sama dibuat" },
          { title: "Pinjaman", note: "Angsuran, bunga, dan biaya dihitung" },
          { title: "Persetujuan", note: "Manager, lalu general manager" },
          { title: "Pencairan", note: "Dana dikeluarkan" },
          { title: "Pelunasan", note: "Pinjaman ditutup dan dilaporkan" },
        ],
      },
    ],
  },
  15: {
    description: "Website dua bahasa untuk program konservasi hutan desa di Kalimantan Tengah, berisi lanskap, publikasi, dan permintaan kerja sama.",
    details: "Teras Rimba mendukung pengelolaan hutan desa berbasis masyarakat di Kalimantan Tengah. Situsnya menampilkan program, roadmap 15 tahun, publikasi, dan trust center dalam bahasa Inggris dan Indonesia. Calon mitra juga bisa meminta investor deck atau mengirim pertanyaan. Saya ikut dalam pertemuan dengan klien, pengembangan, dan deployment.",
    captions: [
      "Halaman-halaman utama situs",
      "Tiga program inti",
      "Publikasi berisi artikel, laporan, dan galeri",
    ],
    caseStudies: [
      {
        title: "Klien pertama, dari meeting sampai rilis",
        sections: [
          { label: "Kebutuhan", text: "Klien menginginkan website yang menonjolkan visual, untuk pembaca di dalam dan luar negeri." },
          { label: "Peran saya", text: "Saya mengerjakannya bersama seorang rekan, dari pertemuan dengan klien, pengembangan, sampai deployment." },
          { label: "Bagian sulit", text: "Permintaan terus berdatangan selama situs dibangun. Kami membuat setiap permintaan, menunjukkannya ke klien, lalu memperbaiki atau menghapusnya sampai disetujui. Peta, terjemahan berbasis Gemini, dan komponen custom paling banyak butuh percobaan." },
          { label: "Deployment", text: "Ini proyek pertama kami di luar kantor, jadi kami juga harus memilih VPS serta menyiapkan deployment dan Cloudflare sendiri. Semua itu baru bagi kami, dan kami mempelajarinya sambil jalan." },
          { label: "Hasil", text: "Situsnya sudah online di terasrimba.com dalam bahasa Inggris dan Indonesia." },
        ],
        flow: [
          { title: "Permintaan", note: "Klien meminta perubahan" },
          { title: "Pembuatan", note: "Kami membuat versi yang berfungsi" },
          { title: "Tinjauan", note: "Diperbaiki atau dihapus" },
          { title: "Persetujuan", note: "Klien menyetujui" },
          { title: "Deployment", note: "Ke VPS, di belakang Cloudflare" },
        ],
      },
    ],
  },
};

export const localizeProject = (project: Project, language: Language): Project => {
  const text = language === "id" ? indonesian[project.id] : undefined;
  if (!text) return project;

  const { title, description, details } = project;
  return {
    ...project,
    title: text.title ?? title,
    description: text.description ?? description,
    details: {
      ...details,
      description: text.details ?? details.description,
      captions: text.captions ?? details.captions,
      caseStudies: text.caseStudies ?? details.caseStudies,
    },
  };
};
