import { useState, useEffect } from "react";
import { navLinks, siteConfig } from "../data/portfolio";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Highlight active nav link on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-[#FEFAE0] border-b-[5px] border-[#1D1C0D] transition-shadow ${
        scrolled ? "hard-shadow" : ""
      }`}
    >
      {/* Desktop row */}
      <div className="flex justify-between items-center w-full px-6 py-4">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-2xl font-black text-[#1D1C0D] italic font-headline uppercase tracking-tighter cursor-pointer bg-transparent border-none p-0"
        >
          {siteConfig.name}
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`font-headline font-bold uppercase tracking-tighter bg-transparent border-none cursor-pointer transition-all hover:skew-x-2 hover:bg-[#06D6A0] px-1 ${
                  isActive
                    ? "text-[#006C4F] border-b-4 border-[#FEC71F]"
                    : "text-[#1D1C0D]"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {/* Hire Me */}
          <a
            href={`mailto:${siteConfig.email}`}
            className="hidden md:inline-block bg-primary-container border-[4px] border-[#1D1C0D] px-6 py-2 font-headline font-bold uppercase tracking-tighter hard-shadow hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all no-underline text-[#1D1C0D]"
          >
            REKRUT GUE
          </a>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2 bg-transparent border-none cursor-pointer"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[3px] bg-[#1D1C0D] transition-transform origin-center ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-[3px] bg-[#1D1C0D] transition-opacity ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-[3px] bg-[#1D1C0D] transition-transform origin-center ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu md:hidden border-t-[3px] border-[#1D1C0D] ${menuOpen ? "open" : ""}`}>
        <div className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-headline font-bold uppercase tracking-tighter text-left bg-transparent border-none cursor-pointer text-[#1D1C0D] hover:bg-[#06D6A0] px-2 py-1 transition-colors"
            >
              {link.label}
            </button>
          ))}
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-2 bg-primary-container border-[4px] border-[#1D1C0D] px-6 py-2 font-headline font-bold uppercase tracking-tighter hard-shadow text-center no-underline text-[#1D1C0D]"
          >
            REKRUT GUE
          </a>
        </div>
      </div>
    </header>
  );
}
