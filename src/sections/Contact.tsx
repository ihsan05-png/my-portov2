import { useRef, useEffect } from "react";
import { siteConfig } from "../data/portfolio";

export default function Contact() {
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
    <section ref={ref} id="contact" className="relative py-20 px-4">
      <div className="reveal max-w-3xl mx-auto bg-primary-container neo-border p-12 relative hard-shadow-lg text-center overflow-hidden">
        {/* BG icon decoration */}
        <div className="absolute -top-10 -left-10 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined icon-filled contact-deco-icon">
            eco
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-5xl md:text-7xl font-headline font-black uppercase tracking-tighter mb-6 relative z-10 leading-none">
          AYO NGOBROL <br />&amp; BIKIN SESUATU YANG KEREN
        </h2>

        <p className="text-xl font-bold mb-10 relative z-10">
          Mau bikin proyek bareng atau cuma mau tanya resep kopi? Gas aja.
        </p>

        {/* CTA */}
        <div className="flex flex-col md:flex-row gap-6 justify-center relative z-10">
          <a
            href={`mailto:${siteConfig.email}`}
            className="bg-[#1D1C0D] text-[#FEFAE0] px-10 py-5 font-headline font-black text-2xl uppercase hard-shadow hover:scale-105 transition-transform inline-block no-underline"
          >
            EMAIL GUE
          </a>

          <div className="flex gap-4 justify-center items-center">
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-16 h-16 bg-white neo-border flex items-center justify-center sticker-rotate-lg hover:rotate-0 transition-all"
            >
              <span className="material-symbols-outlined text-3xl">
                alternate_email
              </span>
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-16 h-16 bg-secondary-container neo-border flex items-center justify-center sticker-rotate-md hover:rotate-0 transition-all"
            >
              <span className="material-symbols-outlined text-3xl">chat</span>
            </a>
          </div>
        </div>

        {/* Collab sticker */}
        <div className="absolute -bottom-8 -right-4 bg-error text-white font-black px-4 py-1 neo-border -rotate-12 z-20">
          BUKA KOLABORASI
        </div>
      </div>
    </section>
  );
}
