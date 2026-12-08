import { Link } from "react-router-dom";
import { contact, navLinks } from "@/data/studio";

export function Footer() {
  return (
    <footer className="border-t border-sand bg-paper">
      <div className="container py-20 md:py-28">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="font-serif text-4xl tracking-[0.14em] md:text-5xl">
              ARCH STUDIO
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-stone">
              Espaços que respiram. Arquitetura que permanece.
            </p>
          </div>

          <nav aria-label="Rodapé" className="md:col-span-2">
            <p className="label mb-6">Navegação</p>
            <ul className="space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors duration-300 hover:text-earth">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="label mb-6">Estúdio</p>
            <address className="space-y-1 text-sm not-italic leading-relaxed">
              {contact.address.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </address>
            <p className="mt-4 space-y-1 text-sm">
              <a href={`mailto:${contact.email}`} className="block transition-colors hover:text-earth">{contact.email}</a>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="block transition-colors hover:text-earth">{contact.phone}</a>
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="label mb-6">Redes</p>
            <ul className="space-y-3 text-sm">
              {contact.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors duration-300 hover:text-earth">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-3 border-t border-sand pt-8 text-xs text-stone md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} ARCH STUDIO. Todos os direitos reservados.</p>
          <p className="uppercase tracking-[0.2em]">Arquitetura · Interiores · Paisagem</p>
        </div>
      </div>
    </footer>
  );
}
