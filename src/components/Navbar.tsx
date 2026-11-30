"use client";

export default function Navbar() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.focus({ preventScroll: false });
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-5 w-full text-center p-2 z-10">
      <nav className="bg-blue-950 p-4 max-w-3xl mx-auto rounded-full">
        <div className="container mx-auto">
          <div className="flex space-x-0 sm:space-x-4 justify-between items-center">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="text-white py-0 px-0 sm:py-3 sm:px-6 hover:text-sky-500 font-bold rounded-full cursor-pointer"
            >
              Proyectos
            </button>
            <div className="flex gap-x-4">
              <button
                type="button"
                onClick={() => scrollToSection("start")}
                className="text-white hover:text-sky-500 font-bold py-3 px-6 rounded-full cursor-pointer"
              >
                Inicio
              </button>
            </div>
            <a
              href="https://wa.me/584129963878"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-stone-50 text-black font-bold py-3 px-6 rounded-full hover:bg-sky-50 hover:text-sky-500 active:bg-blue-950 active:text-white cursor-pointer"
            >
              Contacto
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
