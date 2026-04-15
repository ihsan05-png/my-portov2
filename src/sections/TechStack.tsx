import { useRef, useEffect } from "react";
import { techStack } from "../data/portfolio";

export default function TechStack() {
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
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="stack" className="mb-32">
      <div className="reveal bg-primary-container neo-border p-8 hard-shadow-lg sticker-rotate-sm">
        <h2 className="font-headline font-black uppercase text-4xl mb-8 border-b-4 border-[#1D1C0D] pb-2 inline-block">
          Tech Stack Gue
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {techStack.map((item, i) => (
            <div
              key={item.label}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} bg-white neo-border p-4 flex flex-col items-center justify-center gap-2 hover:scale-105 transition-transform cursor-default`}
            >
              <span className="material-symbols-outlined text-4xl text-primary">
                {item.icon}
              </span>
              <span className="font-black text-sm uppercase">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
