import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks } from "@/data/studio";
import { cn } from "@/lib/utils";

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Páginas com hero de imagem escura no topo: texto claro enquanto não rola
  const overHero = pathname === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color,padding] duration-500 ease-soft",
        scrolled || open ? "border-b border-sand/70 bg-paper py-4 text-ink" : "border-b border-transparent bg-transparent py-6 md:py-8",
        overHero ? "text-paper" : "text-ink",
      )}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Pular para o conteúdo
      </a>
      <div className="container flex items-center justify-between">
        <Link to="/" className="font-serif text-xl tracking-[0.18em] md:text-2xl" aria-label="ARCH STUDIO, página inicial">
          ARCH STUDIO
        </Link>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-10">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    cn(
                      "relative font-sans text-[0.75rem] uppercase tracking-[0.2em] transition-colors duration-300 ease-soft hover:text-earth",
                      overHero && "hover:text-sand",
                      isActive && "after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-current",
                    )
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="relative z-50 flex h-10 w-10 items-center justify-end md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-7">
            <span className={cn("absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ease-soft", open && "translate-y-[6px] rotate-45")} />
            <span className={cn("absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300 ease-soft", open && "-translate-y-[5px] -rotate-45")} />
          </span>
        </button>
      </div>

      {/* Menu mobile em tela cheia */}
      <div
        id="menu-mobile"
        className={cn(
          "fixed inset-0 top-[65px] bg-paper transition-[opacity,visibility] duration-500 ease-soft md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="Menu móvel" className="container flex h-full flex-col justify-between pb-10 pt-12">
          <ul className="space-y-4">
            {navLinks.map((l, i) => (
              <li key={l.to}>
                <NavLink to={l.to} className="flex items-baseline gap-4 font-serif text-5xl font-light tracking-tight text-ink">
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="label">São Paulo · Brasil</p>
        </nav>
      </div>
    </header>
  );
}
