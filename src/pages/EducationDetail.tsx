import { useParams, useNavigate } from "react-router-dom";
import { educations } from "../data/portfolio";

export default function EducationDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const edu = educations.find((e) => e.slug === slug);

  if (!edu) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/60">Halaman tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen px-4 pt-24 pb-12 max-w-2xl mx-auto">
      {/* Tombol kembali */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 mb-8 bg-secondary-container text-on-surface font-headline font-black uppercase text-xs px-3 py-1.5 neo-border hard-shadow hover:opacity-90 active:translate-y-0.5 transition-transform cursor-pointer"
      >
        ← Kembali
      </button>

      {/* Foto */}
      <div className="neo-border hard-shadow overflow-hidden mb-6">
        <img
          src={edu.image}
          alt={edu.imageAlt}
          className="w-full h-auto"
        />
      </div>

      {/* Badge periode */}
      <div className="inline-block bg-secondary-container text-on-surface px-2 py-0.5 font-headline font-black text-[10px] uppercase mb-3 neo-border-3">
        {edu.period}
      </div>

      <h1 className="text-3xl md:text-4xl font-headline font-black uppercase text-secondary-container mb-1">
        {edu.institution}
      </h1>
      <p className="italic text-white/60 mb-6 text-sm">{edu.level}</p>

      <p className="leading-relaxed text-base text-white/90 mb-6">
        {edu.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {edu.tags.map((tag) => (
          <div
            key={tag}
            className="bg-white text-on-surface px-2 py-0.5 font-black text-[10px] uppercase neo-border-3"
          >
            {tag}
          </div>
        ))}
      </div>
    </main>
  );
}
