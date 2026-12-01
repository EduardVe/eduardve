"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.focus({ preventScroll: false });
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 px-2 sm:px-4 z-50 pointer-events-none">
      <nav
        aria-label="Navegación principal"
        className={`pointer-events-auto max-w-3xl mx-auto rounded-full border border-white/15 backdrop-blur-md transition-all duration-300 px-2 py-1.5 sm:px-5 sm:py-2.5 flex items-center justify-between gap-1 sm:gap-2 ${
          scrolled
            ? "bg-blue-950/95 shadow-2xl shadow-blue-950/40"
            : "bg-blue-950/85 shadow-lg shadow-blue-950/25"
        }`}
      >
        <a
          href="https://www.linkedin.com/in/eduard-delgado-9a8878156/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 p-0.5 sm:pl-1 sm:pr-2 sm:py-1 rounded-full hover:bg-white/10 transition-colors duration-200 cursor-pointer group shrink-0"
          aria-label="Perfil de LinkedIn de Eduard Delgado"
        >
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden flex items-center justify-center shadow-sm">
            <svg
              className="w-full h-full text-sky-500 group-hover:text-sky-400 transition-colors"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="12" fill="currentColor" />
              <g fill="#172554" transform="translate(12, 12) scale(1.12) translate(-11.85, -11.75)">
                <path d="M18.5 18.31h-2.75v-4.93c0-.77-.62-1.4-1.4-1.4a1.4 1.4 0 0 0-1.39 1.4v4.93h-2.79v-8.37h2.79v1.11c.44-.78 1.43-1.3 2.28-1.3a3.26 3.26 0 0 1 3.26 3.26v5.3ZM6.88 8.56a1.69 1.69 0 1 1 0-3.38 1.69 1.69 0 0 1 0 3.38Zm1.39 9.75H5.5v-8.37h2.77v8.37Z" />
              </g>
            </svg>
          </span>
          <span className="hidden sm:inline text-white font-semibold tracking-tight text-sm group-hover:text-sky-400 transition-colors">
            Eduard Delgado
          </span>
        </a>

        <div className="flex items-center gap-0.5 sm:gap-2">
          <button
            type="button"
            onClick={() => scrollToSection("start")}
            className="text-stone-200 hover:text-white hover:bg-white/10 font-medium text-xs sm:text-base py-1.5 px-2 sm:py-2 sm:px-4 rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            Inicio
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("projects")}
            className="text-stone-200 hover:text-white hover:bg-white/10 font-medium text-xs sm:text-base py-1.5 px-2 sm:py-2 sm:px-4 rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            Proyectos
          </button>
        </div>

        <a
          href="https://wa.me/584129963878"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-sky-500 text-blue-950 font-bold text-xs sm:text-base py-1.5 px-3 sm:py-2 sm:px-5 rounded-full hover:bg-sky-400 hover:shadow-md hover:shadow-sky-500/30 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
        >
          Contacto
        </a>
      </nav>
    </header>
  );
}
