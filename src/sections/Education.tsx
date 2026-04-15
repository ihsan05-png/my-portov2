import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { educations } from "../data/portfolio";

export default function Education() {
  const ref = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) =>
              el.classList.add("visible")
            );
          }
        });
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const [sma, univ] = educations;

  return (
    <section ref={ref} id="life" className="mb-32">
      <h2 className="reveal text-4xl md:text-5xl font-headline font-black uppercase text-center mb-2">
        Perjalanan Pendidikan
      </h2>
      <p className="reveal text-center font-medium opacity-60 mb-16">
        Dari bangku sekolah sampai kampus — masih jalan terus.
      </p>

      {/* ── Timeline ── */}
      <div className="relative">
        {/* Garis vertikal */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-on-surface z-0" />

        {/* ── Baris 1: SMA — kiri ── */}
        <div className="reveal flex flex-col md:flex-row items-start pb-10">
          <div className="w-full md:w-1/2 flex items-start justify-end">
            {/* Kartu SMA */}
            <div
              className={`w-full md:w-80 ${sma.rotation} bg-charcoal text-white neo-border hard-shadow overflow-hidden z-10 cursor-pointer hover:brightness-110 transition-[filter] duration-200`}
              onClick={() => navigate(`/education/${sma.slug}`)}
            >
              <div className="w-full h-52 overflow-hidden">
                <img src={sma.image} alt={sma.imageAlt}
                  className="w-full h-full object-cover object-[center_87%] hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-2.5">
                <div className="inline-block bg-secondary-container text-on-surface px-2 py-0.5 font-headline font-black text-[10px] uppercase mb-1.5 neo-border-3">
                  {sma.period}
                </div>
                <h3 className="text-sm font-headline font-black uppercase text-secondary-container mb-0.5">
                  {sma.institution}
                </h3>
                <p className="italic text-white/60 mb-1 text-[9px]">{sma.level}</p>
                <p className="leading-snug text-[10px] line-clamp-3">{sma.description}</p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {sma.tags.map((tag) => (
                    <div key={tag} className="bg-white text-on-surface px-1.5 py-0.5 font-black text-[9px] uppercase neo-border-3">
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Connector */}
            <div className="hidden md:flex items-center self-start mt-10 z-10">
              <div className="h-1 w-8 bg-on-surface" />
              <div className="w-4 h-4 bg-secondary-container neo-border-3 shrink-0" />
            </div>
          </div>
          <div className="hidden md:block md:w-1/2" />
        </div>

        {/* ── Baris 2: Kuliah — kanan ── */}
        <div className="reveal reveal-delay-2 flex flex-col md:flex-row items-start">
          <div className="hidden md:block md:w-1/2" />
          <div className="w-full md:w-1/2 flex items-start">
            {/* Connector */}
            <div className="hidden md:flex items-center self-start mt-10 z-10">
              <div className="w-4 h-4 bg-secondary-container neo-border-3 shrink-0" />
              <div className="h-1 w-8 bg-on-surface" />
            </div>
            {/* Kartu UNNES */}
            <div
              className={`w-full md:w-80 ${univ.rotation} bg-charcoal text-white neo-border hard-shadow overflow-hidden z-10 cursor-pointer hover:brightness-110 transition-[filter] duration-200`}
              onClick={() => navigate(`/education/${univ.slug}`)}
            >
              <div className="w-full h-52 overflow-hidden">
                <img src={univ.image} alt={univ.imageAlt}
                  className="w-full h-full object-cover object-[center_70%] hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-2.5">
                <div className="inline-block bg-secondary-container text-on-surface px-2 py-0.5 font-headline font-black text-[10px] uppercase mb-1.5 neo-border-3">
                  {univ.period}
                </div>
                <h3 className="text-sm font-headline font-black uppercase text-secondary-container mb-0.5">
                  {univ.institution}
                </h3>
                <p className="italic text-white/60 mb-1 text-[9px]">{univ.level}</p>
                <p className="leading-snug text-[10px] line-clamp-3">{univ.description}</p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {univ.tags.map((tag) => (
                    <div key={tag} className="bg-white text-on-surface px-1.5 py-0.5 font-black text-[9px] uppercase neo-border-3">
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
