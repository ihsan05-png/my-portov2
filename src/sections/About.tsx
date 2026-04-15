import { useRef, useEffect } from "react";
import { stats } from "../data/portfolio";

export default function About() {
  const ref = useRef<HTMLElement>(null);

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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="about" className="mb-32">
      <div className="reveal bg-surface-container-high neo-border p-12 hard-shadow-lg relative">
        {/* Floating title */}
        <div className="absolute -top-10 left-10 bg-[#1D1C0D] text-[#FEFAE0] px-6 py-2 font-headline font-black text-2xl md:text-3xl uppercase tracking-tighter">
          SIAPA NIH?
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8">
          {/* Bio */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-3xl md:text-4xl font-headline font-black uppercase">
              Master Santai Profesional
            </h3>
            <p className="text-lg md:text-xl leading-relaxed">
              Mulai coding dari warnet sampe akhirnya bisa rakit PC sendiri. Gue
              tipe orang yang lebih milih benerin bug daripada benerin hidup
              (bercanda, dikit). Kalo nggak lagi di depan layar, biasanya gue
              lagi cari kopi enak atau cuma sekedar bengong ngeliatin jalanan.
            </p>
          </div>

          {/* Stats card */}
          <div className="reveal reveal-delay-2 bg-secondary-container neo-border p-6 sticker-rotate-md">
            <h4 className="font-headline font-black text-xl mb-4 border-b-[3px] border-[#1D1C0D] pb-2 uppercase">
              Statistik (Beneran)
            </h4>
            <ul className="space-y-3 font-bold">
              {stats.map((s) => (
                <li key={s.label} className="flex justify-between">
                  <span>{s.label}:</span>
                  <span>{s.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
