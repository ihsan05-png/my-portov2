import { useRef, useEffect } from "react";
import { experiences } from "../data/portfolio";

export default function Experience() {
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
    <section ref={ref} id="magang" className="mb-32">
      <h2 className="reveal text-4xl md:text-5xl font-headline font-black uppercase mb-12 text-center">
        Tempat Magang yang Seru
      </h2>
      <div className="flex flex-col gap-8">
        {experiences.map((exp, i) => (
          <div key={exp.company} className={`reveal reveal-delay-${i + 1} flex flex-col md:flex-row items-start gap-6`}>
            {/* Card */}
            <div className={`bg-surface-container-low neo-border p-6 hard-shadow flex-1 ${exp.rotation}`}>
              <div className={`${exp.tagColor} px-3 py-1 font-black text-xs uppercase mb-4 inline-block`}>
                {exp.period}
              </div>
              <h3 className="text-2xl md:text-3xl font-headline font-black uppercase mb-2">
                {exp.company}
              </h3>
              <p className="font-bold text-primary mb-4 italic">{exp.role}</p>
              <p className="font-medium">{exp.description}</p>
            </div>
            {/* Gambar terpisah */}
            {exp.image && (
              <div className="md:w-72 h-48 md:h-56 neo-border hard-shadow overflow-hidden shrink-0">
                <img
                  src={exp.image}
                  alt={exp.company}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
