import { Link } from "react-router-dom";
import { projects } from "@/data/projects";
import { awards, clients } from "@/data/studio";
import { images } from "@/data/images";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { CtaBlock } from "@/components/CtaBlock";
import { Img } from "@/components/Img";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle();
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const [a, b, c, d] = featured;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink text-paper">
        <img
          src={images.hero}
          alt="Edifício contemporâneo branco com geometria escultural contra o céu"
          className="absolute inset-0 h-full w-full scale-105 object-cover opacity-80 grayscale-[40%] animate-in fade-in duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/5 to-ink/75" aria-hidden />
        <div className="container relative flex h-full flex-col justify-end pb-24 md:pb-28">
          <p className="label mb-6 text-paper/80 animate-fade-up [animation-delay:300ms]">Estúdio de arquitetura · Desde 2009</p>
          <h1 className="text-display font-light animate-fade-up [animation-delay:450ms]">
            ARCH
            <br />
            <span className="md:ml-[18%]">STUDIO</span>
          </h1>
          <div className="mt-10 flex items-end justify-between gap-8">
            <p className="max-w-sm font-serif text-xl font-light italic leading-snug text-paper/90 animate-fade-up [animation-delay:650ms] md:text-2xl">
              Espaços que respiram.
              <br />
              Arquitetura que permanece.
            </p>
            <a href="#projetos" className="group hidden flex-col items-center gap-3 md:flex" aria-label="Rolar até os projetos">
              <span className="label text-paper/70 [writing-mode:vertical-rl]">Rolar</span>
              <span className="relative h-16 w-px overflow-hidden bg-paper/20">
                <span className="absolute inset-0 bg-paper animate-scroll-line" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Projetos em destaque */}
      <section id="projetos" className="scroll-mt-24 py-section" aria-labelledby="destaques-titulo">
        <div className="container">
          <Reveal className="mb-20 grid gap-8 md:mb-28 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <SectionLabel index="01">Projetos selecionados</SectionLabel>
              <h2 id="destaques-titulo" className="mt-8 text-display-sm font-light">
                Obras recentes
              </h2>
            </div>
            <p className="max-w-sm text-ink/70 md:col-span-4 md:col-start-9">
              Uma seleção de residências, edifícios e interiores em que forma, luz e matéria trabalham em silêncio.
            </p>
          </Reveal>

          <div className="grid gap-y-24 md:grid-cols-12 md:gap-x-10 md:gap-y-40">
            {a && (
              <Reveal className="md:col-span-7">
                <ProjectCard project={a} index={1} aspect="landscape" />
              </Reveal>
            )}
            {b && (
              <Reveal className="md:col-span-4 md:col-start-9 md:mt-56" delay={120}>
                <ProjectCard project={b} index={2} aspect="portrait" />
              </Reveal>
            )}
            {c && (
              <Reveal className="md:col-span-4 md:col-start-2">
                <ProjectCard project={c} index={3} aspect="tall" />
              </Reveal>
            )}
            {d && (
              <Reveal className="md:col-span-6 md:col-start-7 md:mt-32" delay={120}>
                <ProjectCard project={d} index={4} aspect="landscape" />
              </Reveal>
            )}
          </div>

          <Reveal className="mt-24 flex justify-end md:mt-32">
            <Link to="/projetos" className="link-underline text-sm uppercase tracking-[0.2em]">
              Ver todos os projetos
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Filosofia */}
      <section className="border-t border-sand py-section" aria-labelledby="filosofia-titulo">
        <div className="container grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <SectionLabel index="02">Filosofia</SectionLabel>
          </Reveal>
          <div className="md:col-span-8 md:col-start-5">
            <Reveal>
              <blockquote id="filosofia-titulo" className="font-serif text-4xl font-light leading-[1.1] tracking-tight md:text-6xl">
                “Acreditamos que a boa arquitetura não se impõe. Ela se acomoda ao lugar, acolhe a vida e deixa a luz fazer o resto.”
              </blockquote>
            </Reveal>
            <div className="mt-20 grid gap-12 md:grid-cols-8">
              <Reveal className="md:col-span-4 md:col-start-5" delay={150}>
                <p className="leading-[1.8] text-ink/80">
                  Há mais de quinze anos o ARCH STUDIO projeta espaços a partir de poucos princípios: respeito ao terreno, materiais
                  honestos, luz natural e uma obsessão pelo detalhe que não se vê. Nosso trabalho é retirar o excesso até que reste
                  apenas o essencial.
                </p>
                <Link to="/sobre" className="link-underline mt-10 text-sm uppercase tracking-[0.2em]">
                  Conheça o estúdio
                </Link>
              </Reveal>
              <Reveal className="order-first md:col-span-3 md:row-start-1" delay={50}>
                <Img src={images.drawings} alt="Desenhos técnicos e croquis sobre a mesa de trabalho" frameClassName="aspect-[3/4]" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Prêmios e clientes */}
      <section className="border-t border-sand py-section" aria-labelledby="premios-titulo">
        <div className="container grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <SectionLabel index="03">Reconhecimento</SectionLabel>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-5">
            <h2 id="premios-titulo" className="label mb-8 text-ink">Prêmios</h2>
            <ul className="divide-y divide-sand border-y border-sand">
              {awards.map((aw) => (
                <li key={aw.title + aw.year} className="grid grid-cols-[3.5rem_1fr] gap-4 py-4 text-xs uppercase tracking-[0.16em] md:grid-cols-[4rem_1fr_auto]">
                  <span className="text-stone">{aw.year}</span>
                  <span>{aw.title}</span>
                  <span className="col-start-2 text-stone md:col-start-auto md:text-right">{aw.project}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="md:col-span-3 md:col-start-10" delay={150}>
            <h2 className="label mb-8 text-ink">Clientes</h2>
            <ul className="space-y-4 border-t border-sand pt-4 text-xs uppercase tracking-[0.16em] text-ink/80">
              {clients.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
