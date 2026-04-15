import { useRef, useEffect } from "react";
import { projects } from "../data/portfolio";

export default function Projects() {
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
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const [large, medium, small] = projects;

  return (
    <section ref={ref} id="projects" className="mb-32">
      {/* Judul section */}
      <h2 className="reveal text-5xl md:text-6xl font-headline font-black uppercase tracking-tighter mb-16 text-center">
        <span className="bg-on-surface text-primary-container px-4">
          PROYEK KEREN
        </span>
      </h2>

      {/* Grid proyek */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-8">

        {/* ── Kartu besar ── */}
        {large && (
          <div className="reveal md:col-span-3 md:row-span-2 bg-white neo-border p-4 hard-shadow sticker-rotate-sm hover:rotate-0 transition-transform">
            {/* Gambar proyek — klik untuk buka link */}
            <a
              href={large.url}
              target="_blank"
              rel="noreferrer"
              className="block w-full h-72 md:h-80 neo-border mb-6 overflow-hidden group bg-[#0a0e1a]"
            >
              {large.image ? (
                <img
                  src={large.image}
                  alt={large.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-on-surface-variant font-headline font-bold uppercase">
                  Belum ada gambar
                </div>
              )}
            </a>
            <div className="p-2">
              <h4 className="text-2xl md:text-3xl font-headline font-black uppercase mb-3">
                {large.title}
              </h4>
              {large.quote && (
                <p className="mb-2 font-medium italic">{large.quote}</p>
              )}
              {large.description && (
                <p className="mb-4 text-sm font-medium">{large.description}</p>
              )}
              <div className="flex justify-between items-end">
                <div className="flex gap-2 flex-wrap">
                  {large.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-primary-container text-[10px] font-black neo-border-3 px-2 py-0.5 uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {large.url && (
                  <a
                    href={large.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-on-surface hover:text-primary transition-colors"
                    aria-label={`Buka ${large.title}`}
                  >
                    <span className="material-symbols-outlined text-4xl">
                      arrow_outward
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── Kartu sedang ── */}
        {medium && (
          <div className="reveal reveal-delay-1 md:col-span-3 bg-surface-container-low neo-border p-4 hard-shadow sticker-rotate-md hover:rotate-0 transition-transform flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-1/2 h-48 bg-primary neo-border overflow-hidden shrink-0">
              {medium.image && (
                <img
                  src={medium.image}
                  alt={medium.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="flex flex-col justify-center">
              <h4 className="text-xl md:text-2xl font-headline font-black uppercase mb-2">
                {medium.title}
              </h4>
              <p className="text-sm font-medium mb-4">{medium.description}</p>
              {medium.url ? (
                <a
                  href={medium.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-fit bg-on-surface text-surface text-xs font-black px-4 py-2 uppercase hover:bg-primary transition-colors no-underline"
                >
                  Cek Dong
                </a>
              ) : (
                <span className="w-fit bg-on-surface text-surface text-xs font-black px-4 py-2 uppercase opacity-50 cursor-not-allowed">
                  Segera Hadir
                </span>
              )}
            </div>
          </div>
        )}

        {/* ── Kartu kecil ── */}
        {small && (
          <div className="reveal reveal-delay-2 md:col-span-3 bg-secondary-container neo-border p-4 hard-shadow -rotate-1 hover:rotate-0 transition-transform">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-xl md:text-2xl font-headline font-black uppercase">
                {small.title}
              </h4>
              <span className="material-symbols-outlined icon-filled text-3xl">
                local_cafe
              </span>
            </div>
            <p className="text-sm font-medium">{small.description}</p>
          </div>
        )}
      </div>
    </section>
  );
}
