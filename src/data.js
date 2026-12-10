import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/php.png";
import Tools3 from "/assets/tools/python.png";
import Tools4 from "/assets/tools/js.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/laravel.png";
import Tools7 from "/assets/tools/Flask.png";
import Tools8 from "/assets/tools/reactjs.png";
import Tools9 from "/assets/tools/tailwind.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/mysql.png";
import Tools13 from "/assets/tools/github.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "PHP",
    ket: "Language",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Python",
    ket: "Language",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "JavaScript",
    ket: "Language",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Laravel",
    ket: "Framework",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Flask",
    ket: "Framework",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "ReactJS",
    ket: "Framework",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "TailwindCSS",
    ket: "Framework",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "MySQL",
    ket: "Database",
    dad: "1200",
  },
  {
    id: 13,
    gambar: Tools13,
    nama: "GitHub",
    ket: "Repository",
    dad: "1300",
  },
];

import Proyek1 from "/assets/proyek/proyek1.webp";
import Proyek2 from "/assets/proyek/proyek2.webp";
import Proyek3 from "/assets/proyek/proyek3.webp";
import Proyek4 from "/assets/proyek/proyek4.webp";
import Proyek7 from "/assets/proyek/proyek7.webp";
import Proyek8 from "/assets/proyek/proyek8.webp";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Sistem Palang Pintu Otomatis dengan Face Recognition",
    desk: "Sistem palang pintu otomatis berbasis IoT dengan face recognition menggunakan Python dan OpenCV. Sistem mampu mengidentifikasi wajah pengguna secara real-time dan mengontrol akses pintu secara otomatis melalui integrasi web.",
    tools: ["JavaScript", "OpenCV", "Python", "TailwindCSS", "Flask", "MySQL", "Arduino IDE", "CMake", "SweetAlert2"],
    role: "Full-Stack Developer",
    github: "https://github.com/rae4321/sistem-palang-pintu-otomatis-face-recognition",
    link: "",
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Platform Undangan Pernikahan Digital Interaktif",
    desk: "Aplikasi web undangan pernikahan digital yang menampilkan informasi acara, galeri foto, dan fitur RSVP real-time. Dirancang dengan antarmuka responsif dan interaktif menggunakan ReactJS, TailwindCSS, dan Supabase.",
    role: "Frontend Developer",
    tools: ["ReactJS", "TailwindCSS", "JavaScript", "Supabase", "Vite", "Vercel"],
    github: "https://github.com/rae4321/wedding-hani-andri",
    link: "https://wedding-hani-andri.vercel.app/",
    dad: "300",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Web Iuran Pemeliharaan Lingkungan (IPL)",
    desk: "Aplikasi web untuk mengelola iuran pemeliharaan lingkungan di komplek perumahan, dilengkapi fitur manajemen data warga, pencatatan pembayaran iuran, serta laporan keuangan terstruktur.",
    tools: ["PHP", "MySQL", "Bootstrap", "AdminLTE"],
    role: "Backend Developer",
    github: "https://github.com/rae4321/project-kelompok-ipl",
    link: "",
    dad: "400",
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Sistem Pendukung Keputusan Pemilihan Laptop (SPK)",
    desk: "Aplikasi web sistem pendukung keputusan yang membantu pengguna menentukan rekomendasi laptop terbaik sesuai kebutuhan dan anggaran menggunakan metode perhitungan Weighted Product (WP).",
    role: "Full-Stack Developer",
    tools: ["PHP", "MySQL"],
    github: "https://github.com/rae4321/spk_pemilihan_laptop",
    link: "",
    dad: "500",
  },
  {
    id: 5,
    gambar: Proyek8,
    nama: "Kurasi Pilihan — Web Katalog & Affiliate Bridge",
    desk: "Aplikasi web katalog kurasi produk yang berfungsi sebagai halaman jembatan (bridge page) cepat dan ringan untuk menghubungkan pengguna dengan produk pilihan secara optimal.",
    role: "Full-Stack Developer",
    tools: ["React", "TailwindCSS", "Vite", "Cloudflare Pages"],
    github: "https://github.com/rae4321/bridge-page",
    link: "https://kurasipilihan.my.id/",
    dad: "600",
  },
  {
    id: 6,
    gambar: Proyek7,
    nama: "Dapur Mamaza — Web Pemesanan Makanan Online",
    desk: "Aplikasi web untuk mengelola pesanan makanan dan minuman di Dapur Mamaza, dilengkapi fitur manajemen menu, pemesanan online terintegrasi, dan laporan penjualan.",
    tools: ["TypeScript", "JavaScript", "React", "TailwindCSS", "Vite", "Vercel"],
    role: "Frontend Developer",
    github: "https://github.com/rae4321/dapur-mamaza",
    link: "https://dapurmamaza.vercel.app/",
    dad: "700",
  },
];

import Sertifikat1 from "/assets/sertifikat/sertifikat1.webp";
import Sertifikat2 from "/assets/sertifikat/sertifikat2.webp";
import Sertifikat3 from "/assets/sertifikat/sertifikat3.webp";
import Sertifikat4 from "/assets/sertifikat/sertifikat4.webp";
import Sertifikat5 from "/assets/sertifikat/sertifikat5.webp";
import Sertifikat6 from "/assets/sertifikat/sertifikat6.webp";

export const listSertifikat = [
  {
    id: 1,
    gambar: Sertifikat1,
    nama: "Sertifikat Pemrograman",
    ket: "Sertifikat yang menunjukkan keahlian dalam pemrograman.",
    link: "SKILL_PASSPORT_250205070128.pdf",
    dad: "200",
  },
  {
    id: 2,
    gambar: Sertifikat2,
    nama: "Sertifikat JavaScript",
    ket: "Sertifikat yang menunjukkan keahlian dalam pengembangan aplikasi web menggunakan JavaScript.",
    link: "js.pdf",
    dad: "300",
  },
  {
    id: 3,
    gambar: Sertifikat3,
    nama: "Sertifikat CSS",
    ket: "Sertifikat yang menunjukkan keahlian dalam pengembangan tampilan aplikasi web menggunakan CSS.",
    link: "css.pdf",
    dad: "400",
  },
  {
    id: 4,
    gambar: Sertifikat4,
    nama: "Sertifikat SQL",
    ket: "Sertifikat yang menunjukkan keahlian dalam pengembangan database menggunakan SQL.",
    link: "SQL.pdf",
    dad: "500",
  },
  {
    id: 5,
    gambar: Sertifikat5,
    nama: "Sertifikat MikroTik",
    ket: "Sertifikat yang menunjukkan keahlian dalam konfigurasi dan pengelolaan jaringan menggunakan MikroTik.",
    link: "MikroTik.pdf",
    dad: "600",
  },
  {
    id: 6,
    gambar: Sertifikat6,
    nama: "Sertifikat Pemrograman Web",
    ket: "Sertifikat yang menunjukkan keahlian dalam pemrograman web.",
    link: "sertifikat_course_123_2257138_180426052104.pdf",
    dad: "700",
  },
];