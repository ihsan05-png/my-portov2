import { siteConfig } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-[#FEC71F] text-[#1D1C0D] font-body font-medium text-sm uppercase w-full border-t-[5px] border-[#1D1C0D] mt-20 px-8 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="font-black text-[#1D1C0D]">
        © {siteConfig.year} IHSAN PRATAMA PUTRA.
      </div>
      <div className="flex gap-8">
        <a
          href={siteConfig.github}
          target="_blank"
          rel="noreferrer"
          className="text-[#1D1C0D] no-underline hover:rotate-3 hover:scale-110 transition-all active:scale-95 inline-block"
        >
          GITHUB
        </a>
        <a
          href={siteConfig.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-[#1D1C0D] no-underline hover:rotate-3 hover:scale-110 transition-all active:scale-95 inline-block"
        >
          LINKEDIN
        </a>
        <a
          href={siteConfig.instagram}
          target="_blank"
          rel="noreferrer"
          className="text-[#1D1C0D] no-underline hover:rotate-3 hover:scale-110 transition-all active:scale-95 inline-block"
        >
          INSTAGRAM
        </a>
      </div>
    </footer>
  );
}
