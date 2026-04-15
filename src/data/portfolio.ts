// ─── Portfolio Data ─────────────────────────────────────────────────────────
// Edit this file to personalise the portfolio content.

export const siteConfig = {
  name: "IHSAN.DEV",
  title: "Skatepark Digital Ihsan",
  tagline:
    "Developer full-stack di siang hari, spesialis nongkrong profesional di malam hari. Gue bikin hal-hal yang keren.",
  email: "ihsanprt7@gmail.com",
  github: "https://github.com/ihsan05-png",
  linkedin: "https://linkedin.com/",
  instagram: "https://www.instagram.com/ihsnpp/",
  year: 2026,
};

export const navLinks = [
  { label: "STACK",      href: "#stack" },
  { label: "MAGANG",     href: "#magang" },
  { label: "KEHIDUPAN",  href: "#life" },
  { label: "PROYEK",     href: "#projects" },
  { label: "KONTAK",     href: "#contact" },
];

export interface TechItem {
  icon: string;
  label: string;
}

export const techStack: TechItem[] = [
  { icon: "javascript",   label: "Javascript" },
  { icon: "data_object",  label: "Typescript" },
  { icon: "api",          label: "React.js" },
  { icon: "terminal",     label: "Node.js" },
  { icon: "css",          label: "Tailwind" },
  { icon: "storage",      label: "PostgreSQL" },
];

export interface Experience {
  period: string;
  company: string;
  role: string;
  description: string;
  tagColor: string; // bg- class
  rotation: string; // CSS class
  image?: string;
}

export const experiences: Experience[] = [
  {
    period: "Jan 2026 - Jun 2026",
    company: "Kaspa Space",
    role: "Full-Stack Intern",
    description:
      "Membuat website Kaspa Space, yaitu website untuk booking coworking space. Di sini saya belajar banyak tentang laravel,React, Node.js.",
    tagColor: "bg-secondary-container",
    rotation: "sticker-rotate-sm",
    image: "/magang-kaspa.jpeg",
  },
];

export interface Project {
  title: string;
  quote?: string;
  description: string;
  tags: string[];
  image?: string;
  url?: string;
  size: "large" | "medium" | "small";
}

export const projects: Project[] = [
  {
    title: "IhsAnkasa — Porto v1",
    quote: '"Journey Beyond the Digital Horizon."',
    description: "Web portofolio versi pertama dengan tema luar angkasa. Dibangun dari nol pakai HTML, CSS, dan JS murni.",
    tags: ["HTML", "CSS", "JS"],
    image: "/mockup-myporto.png",
    url: "https://ihs-ankasa.vercel.app/",
    size: "large",
  },
  {
    title: "Hype Market",
    quote: undefined,
    description: "Marketplace buat jualan barang-barang gaib hasil war.",
    tags: ["REACT", "NODE"],
    url: undefined,
    size: "medium",
  },
  {
    title: "Pelacak Kopi Pro",
    quote: undefined,
    description:
      "Biar lu tau udah berapa liter kafein yang mengalir di darah lu hari ini.",
    tags: ["PWA"],
    size: "small",
  },
];

export interface Education {
  slug: string;
  period: string;
  institution: string;
  level: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imagePosition: string; // object-position CSS value
  rotation: string;
}

export const educations: Education[] = [
  {
    slug: "sma",
    period: "2020 – 2023",
    institution: "SMAN 01 Teras",
    level: "Sekolah Menengah Atas",
    description:
      "Masa SMA yang penuh kenangan. Di sini mulai kenal dunia coding dan desain web. Bukannya fokus belajar fisika, malah asyik ngulik HTML dan CSS sendiri. Dari sini semua berawal.",
    tags: ["IPA", "Ekskul IT", "Angkatan 2023"],
    image: "/masa-sma.jpeg",
    imageAlt: "Masa SMA di SMAN 01 Teras",
    imagePosition: "center",
    rotation: "sticker-rotate-sm",
  },
  {
    slug: "kuliah",
    period: "2023 – Sekarang",
    institution: "Universitas Negeri Semarang",
    level: "Perguruan Tinggi Negeri",
    description:
      "Sekarang lagi nempuh ilmu di UNNES sambil terus ngasah skill di dunia nyata. Kuliah sambil magang, bikin proyek, dan tetap sempet nongkrong. Hidup harus balance.",
    tags: ["Mahasiswa Aktif", "UNNES", "Semarang"],
    image: "/masa-kuliah.jpeg",
    imageAlt: "Masa kuliah di Universitas Negeri Semarang",
    imagePosition: "top",
    rotation: "sticker-rotate-md",
  },
];

export const stats = [
  { label: "KEBERUNTUNGAN", value: "★★☆☆☆" },
  { label: "SKILL",         value: "★★★★☆" },
  { label: "SANTAI",        value: "★★★★★" },
  { label: "BUG",           value: "ERROR 404" },
];
