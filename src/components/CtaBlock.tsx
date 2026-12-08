import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

/** Bloco amplo de chamada para contato. */
export function CtaBlock() {
  return (
    <section className="border-t border-sand py-section" aria-labelledby="cta-titulo">
      <Reveal className="container">
        <SectionLabel>Novo projeto</SectionLabel>
        <div className="mt-10 grid gap-12 md:grid-cols-12 md:items-end">
          <h2 id="cta-titulo" className="text-display-sm font-light md:col-span-9">
            Vamos desenhar <em className="italic text-earth">o seu</em> próximo espaço?
          </h2>
          <div className="md:col-span-3 md:pb-4 md:text-right">
            <Link to="/contato" className="link-underline font-sans text-sm uppercase tracking-[0.2em]">
              Iniciar conversa
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
