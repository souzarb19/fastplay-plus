"use client";

export function scrollToSection(id: string, block: ScrollLogicalPosition = "center") {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = window.__lenis;
  if (lenis) {
    const rect = el.getBoundingClientRect();
    const absoluteTop = rect.top + window.scrollY;
    const offset =
      block === "center"
        ? Math.max(0, (window.innerHeight - rect.height) / 2)
        : 80;
    lenis.scrollTo(Math.max(0, absoluteTop - offset), { duration: 1.3 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block });
  }
  window.history.replaceState(null, "", `#${id}`);
}

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-black/90 via-black/55 to-transparent backdrop-blur-sm">
      <div className="flex w-full items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (window.__lenis) {
              window.__lenis.scrollTo(0, { duration: 1.2 });
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-1.5 text-xl font-black tracking-tighter uppercase"
        >
          <span className="text-white">FASTPLAY</span>
          <span className="text-[#e50914]">+</span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-300 md:flex">
          <a
            href="#catalogo"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("catalogo", "center");
            }}
            className="transition hover:text-white"
          >
            Catálogo
          </a>
          <a
            href="#como-funciona"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("como-funciona", "center");
            }}
            className="transition hover:text-white"
          >
            Como funciona
          </a>
          <a
            href="#planos"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("planos", "center");
            }}
            className="transition hover:text-white"
          >
            Planos
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("faq", "start");
            }}
            className="transition hover:text-white"
          >
            Dúvidas
          </a>
        </nav>

        <a
          href="#planos"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("planos", "center");
          }}
          className="rounded-full border border-white/20 bg-white/[0.12] px-5 py-2 text-sm font-semibold tracking-[-0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] backdrop-blur-xl transition-all duration-200 hover:border-white/35 hover:bg-white/[0.2] active:scale-[0.97]"
        >
          Assinar
        </a>
      </div>
    </header>
  );
}
