import { useEffect, useState } from "react";
import { siteConfig } from "../data/portfolio";

const MESSAGES = [
  "Nyiapin kopi dulu...",
  "Loading jurus-jurus keren...",
  "Warming up bentar...",
  "Sebentar lagi masuk...",
];

interface Props {
  onEnter: () => void;
}

export default function LoadingScreen({ onEnter }: Props) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  // Cycle through status messages
  useEffect(() => {
    const id = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length);
    }, 1200);
    return () => clearInterval(id);
  }, []);

  const handleEnter = () => {
    setExiting(true);
    // Wait for fade-out, then unmount
    setTimeout(onEnter, 600);
  };

  return (
    <div
      className={`fixed inset-0 z-[999] transition-opacity duration-500 ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ backgroundColor: "#06d6a0" }}
    >
      {/* ── Grainy texture overlay ── */}
      <div
        className="fixed inset-0 pointer-events-none z-[100]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          opacity: 0.05,
        }}
      />

      {/* ── Background decorative splatters ── */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full blur-xl rotate-12"
          style={{
            top: "-10%", left: "-5%",
            width: 256, height: 256,
            backgroundColor: "#fec71f",
            mixBlendMode: "multiply",
            opacity: 0.4,
          }}
        />
        <div
          className="absolute rounded-full border-[10px] border-[#1d1c0d]"
          style={{
            bottom: "20%", right: "-10%",
            width: 320, height: 320,
            backgroundColor: "#06d6a0",
            opacity: 0.3,
          }}
        />
        <div
          className="absolute rounded-full blur-lg"
          style={{
            top: "40%", right: "10%",
            width: 128, height: 128,
            backgroundColor: "#ba1a1a",
            mixBlendMode: "screen",
            opacity: 0.2,
          }}
        />
        {/* Spray-paint doodle */}
        <svg
          className="absolute opacity-20"
          style={{ top: 80, left: "25%" }}
          width={192} height={192}
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          fill="#1d1c0d"
        >
          <path d="M44.7,-76.4C58.2,-69.2,70.1,-58.5,78.8,-45.4C87.4,-32.3,92.8,-16.1,91.8,-0.6C90.8,15,83.4,29.9,74.1,43.9C64.8,57.9,53.6,70.9,39.8,78.3C26.1,85.6,9.8,87.3,-6.2,85.6C-22.3,83.8,-38.1,78.5,-51.7,69.5C-65.3,60.5,-76.8,47.8,-83.4,33.3C-90,18.8,-91.7,2.5,-87.7,-12.3C-83.6,-27.1,-73.9,-40.4,-61.7,-49.9C-49.5,-59.4,-34.9,-65.2,-21,-72.1C-7.2,-79,5.9,-87.1,21.9,-83.6C37.9,-80.1,56.8,-65,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
      </div>

      {/* ── Fixed header ── */}
      <header className="fixed top-0 left-0 flex justify-between items-center w-full px-6 py-4 border-b-[5px] border-[#1D1C0D] bg-[#FEFAE0] z-30">
        <div className="text-2xl font-black text-[#1D1C0D] italic font-headline uppercase tracking-tighter">
          {siteConfig.name}
        </div>
        <div className="bg-[#fec71f] px-4 py-1 border-[3px] border-[#1D1C0D] font-headline font-bold text-xs">
          VIBE CHECK LOLOS
        </div>
      </header>

      {/* ── Main content ──
           loader-main (CSS class): min-h-screen + pt-[88px] pb-[96px]
           accounts for fixed header (~72px) + footer (~80px) ── */}
      <main className="loader-main relative z-10 flex flex-col items-center justify-center text-center gap-12 px-6">

        {/* ── Big title ── */}
        <div className="relative">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-headline font-black text-on-surface uppercase tracking-tighter leading-none -rotate-3 bg-surface neo-border px-6 py-3 md:px-8 md:py-4 hard-shadow">
            MASUK DULU...
          </h1>
          <div className="absolute -top-6 -right-4 md:-right-12 bg-secondary-container text-on-surface font-headline font-bold text-lg md:text-2xl px-3 py-2 rotate-6 neo-border-4">
            SIAP GAS!
          </div>
        </div>

        {/* ── Skateboard loading rail ── */}
        <div className="w-full max-w-2xl">
          {/* Rail */}
          <div className="relative h-3 bg-on-surface w-full overflow-visible mb-8">
            {/* Sliding skater */}
            <div className="skate-slide">
              <span className="material-symbols-outlined icon-filled text-5xl text-on-surface">
                skateboarding
              </span>
            </div>
          </div>

          {/* Status text + dots */}
          <div className="flex flex-col items-center gap-4">
            <p className="font-headline font-bold text-xl md:text-2xl text-on-surface uppercase tracking-tight italic bg-secondary-container inline-block px-4 py-1 neo-border-3">
              {MESSAGES[msgIndex]}
            </p>
            <div className="flex justify-center gap-2">
              {(["bounce-delay-0", "bounce-delay-1", "bounce-delay-2"] as const).map((cls) => (
                <span key={cls} className={`block w-3 h-3 bg-on-surface animate-bounce ${cls}`} />
              ))}
            </div>
          </div>
        </div>

        {/* ── Enter button ── */}
        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={handleEnter}
            className="group relative px-10 py-5 bg-surface neo-border hard-shadow overflow-hidden cursor-pointer transition-all active:translate-x-1 active:translate-y-1 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
          >
            <span className="relative z-10 font-headline font-black text-2xl md:text-3xl text-on-surface uppercase tracking-tighter">
              MASUK KE PARK
            </span>
            {/* Hover sheen */}
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-primary-container to-transparent opacity-0 group-hover:opacity-40 -translate-x-full group-hover:translate-x-full transition-all duration-700 pointer-events-none" />
          </button>
          <p className="font-body font-medium text-on-surface text-sm uppercase opacity-70">
            Shift + Klik buat ekstra flip
          </p>
        </div>
      </main>

      {/* ── Decorative sticker — bolt icon ── */}
      <div className="fixed top-32 right-10 hidden lg:block -rotate-6 z-0 neo-border-4 hard-shadow">
        <div className="bg-primary p-4">
          <span className="material-symbols-outlined icon-filled text-on-primary text-6xl">
            bolt
          </span>
        </div>
      </div>

      {/* ── Fixed footer ── */}
      <footer className="fixed bottom-0 left-0 flex flex-col md:flex-row justify-between items-center w-full px-8 py-5 gap-4 border-t-[5px] border-on-surface bg-secondary-container z-20">
        <div className="font-black text-on-surface font-headline">{siteConfig.name}</div>
        <div className="font-body font-medium text-sm uppercase text-on-surface">
          © {siteConfig.year} IHSAN. DISTIKER DI BALI. SEMUA HAK TIDAK DICADANGKAN.
        </div>
        <div className="flex gap-4">
          {["GITHUB", "LINKEDIN", "INSTAGRAM"].map((s) => (
            <span
              key={s}
              className="hover:rotate-3 hover:scale-110 transition-all font-body font-medium text-sm uppercase cursor-pointer text-on-surface"
            >
              {s}
            </span>
          ))}
        </div>
      </footer>

    </div>
  );
}
