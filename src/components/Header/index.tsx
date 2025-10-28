import { useState } from "react";

const Header = () => {

  const [open, setOpen] = useState(false);
  const links = [
    {
      title: "Sobre mí",
      url: "#aboutme"
    },
    {
      title: "Habilidades",
      url: "#skills"
    },
    {
      title: "Experiencia",
      url: "#experiences"
    },
    {
      title: "Proyectos",
      url: "#projects"
    },
    {
      title: "Contacto",
      url: "#contactme"
    }
  ];
  //const links = ["Sobre mí", "Habilidades", "Experiencia", "Proyectos", "Contacto"];
  return (
    <header className="sticky top-0 z-50">
      <div className="backdrop-blur-lg bg-white/60 border-b border-white/30">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="text-rose-500 font-extrabold text-lg md:text-xl tracking-tight flex items-center gap-2">
              <span className="text-emerald-700 text-sm md:text-base">{"<"}</span>
              <span className="leading-none">Fernando</span>
              <span className="text-emerald-700 text-sm md:text-base">{" />"}</span>
            </a>

            <nav className="hidden md:flex items-center gap-6">

              {links.map((l) => (
                <a
                  key={l.title}
                  href={`${l.url.replace(/\s+/g, "-").toLowerCase()}`}
                  className="text-slate-700 hover:text-violet-600 transition-colors text-sm md:text-base hover:underline hover:underline-offset-4 decoration-2 decoration-violet-500"
                >
                  {l.title}
                </a>
              ))}
            </nav>

            <div className="md:hidden">
              <button
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="p-2 rounded-md text-slate-700 hover:bg-white/40 transition"
              >
                {open ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden ${open ? "block" : "hidden"} transition`}>
          <div className="px-4 pb-4 flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.title}
                href={`${l.url.replace(/\s+/g, "-").toLowerCase()}`}
                className="block px-3 py-2 rounded-md text-slate-800 hover:bg-white/50 transition"
                onClick={() => setOpen(false)}
              >
                {l.title}
              </a>
            ))}

          </div>
        </div>
      </div>
    </header>
  )
}

export default Header;