import { useEffect, useRef } from "react";
import { siteConfig } from "../data/portfolio";

const PORTRAIT = "/saya.png";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll(".reveal");
    const t = setTimeout(() => {
      items?.forEach((el) => el.classList.add("visible"));
    }, 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={ref}
      className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32"
    >
      {/* ── Kiri: Teks ───────────────────────────── */}
      <div className="z-10">
        {/* Stiker badge */}
        <div className="reveal inline-block bg-secondary-container neo-border-4 px-4 py-1 mb-6 sticker-rotate-sm font-headline font-black uppercase text-xl">
          YO! SELAMAT DATANG DI
        </div>

        {/* Judul */}
        <h1 className="reveal reveal-delay-1 text-6xl md:text-7xl lg:text-8xl font-headline font-black uppercase tracking-tighter leading-none mb-8">
          Skatepark{" "}
          <span className="text-primary underline decoration-10 decoration-secondary-container">
            Digital
          </span>{" "}
          {siteConfig.name.split(".")[0]}
        </h1>

        {/* Tagline */}
        <p className="reveal reveal-delay-2 text-xl md:text-2xl font-medium mb-10 max-w-lg">
          {siteConfig.tagline}
        </p>

        {/* Tombol CTA */}
        <div className="reveal reveal-delay-3 flex flex-wrap gap-4 items-start">
          <button
            type="button"
            onClick={scrollToProjects}
            className="bg-primary-container neo-border px-8 py-4 font-headline font-black text-xl md:text-2xl hard-shadow-lg hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
          >
            LIHAT KARYA KEREN
          </button>
          <div className="relative pt-4 pl-4 hidden md:block">
            <span className="material-symbols-outlined text-5xl rotate-120 absolute -top-8 left-0">
              subdirectory_arrow_right
            </span>
            <p className="font-headline italic text-lg opacity-60">
              Klik ini atau terserah
            </p>
          </div>
        </div>
      </div>

      {/* ── Kanan: Foto ───────────────────────────── */}
      <div className="reveal reveal-delay-2 relative flex justify-center items-center">
        <div className="relative w-full max-w-md aspect-square bg-white neo-border hard-shadow-lg sticker-rotate-md p-4 overflow-hidden flex items-center justify-center">
          {/* Ikon dekorasi */}
          <span className="material-symbols-outlined icon-filled absolute top-4 left-6 text-4xl text-primary-container -rotate-12 opacity-80">
            star
          </span>
          <span className="material-symbols-outlined icon-filled absolute top-20 right-8 text-3xl text-secondary-container rotate-45 opacity-70">
            bolt
          </span>
          <span className="material-symbols-outlined absolute bottom-12 right-12 text-5xl text-primary-container rotate-12 opacity-60">
            favorite
          </span>
          <span className="material-symbols-outlined icon-filled absolute bottom-4 left-16 text-3xl text-secondary-container -rotate-45 opacity-80">
            star
          </span>

          {/* Foto */}
          <img
            src={PORTRAIT}
            alt="Foto Ihsan"
            className="w-full h-full object-cover relative z-10"
          />

          {/* Label stiker */}
          <div className="absolute top-4 right-4 bg-error text-white p-2 neo-border-3 sticker-rotate-lg font-black text-sm z-20">
            BUKAN BOT
          </div>
          <div className="absolute bottom-10 left-4 bg-secondary-container p-2 neo-border-3 -rotate-12 font-black text-xs uppercase tracking-widest z-20">
            99% Kafein
          </div>
        </div>
      </div>
    </section>
  );
}
