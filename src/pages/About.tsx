import { images } from "@/data/images";
import { team, values } from "@/data/studio";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { Img } from "@/components/Img";
import { CtaBlock } from "@/components/CtaBlock";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export default function About() {
  useDocumentTitle("Sobre");
  return (
    <>
      <PageHeader
        label="Sobre o estúdio"
        title={
          <>
            Projetamos com <em className="italic">calma</em>, para durar.
          </>
        }
        intro="Fundado em 2009 em São Paulo, o ARCH STUDIO reúne arquitetos, designers de interiores e paisagistas em torno de uma mesma convicção: espaços bem pensados melhoram a vida de quem os habita."
      />

      {/* Imagem ampla */}
      <Reveal className="container">
        <Img src={images.officeLight} alt="Estúdio de trabalho com mesas longas e luz natural" frameClassName="aspect-[16/9] md:aspect-[21/9]" loading="eager" />
        <p className="label mt-4">O estúdio, Jardins, São Paulo</p>
      </Reveal>

      {/* História */}
      <section className="py-section" aria-labelledby="historia">
        <div className="container grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <SectionLabel index="01">História</SectionLabel>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-5">
            <h2 id="historia" className="font-serif text-4xl font-light leading-tight tracking-tight md:text-5xl">
              De um pequeno ateliê a um estúdio reconhecido internacionalmente.
            </h2>
          </Reveal>
          <Reveal className="space-y-6 leading-[1.8] text-ink/80 md:col-span-3 md:col-start-10 md:pt-3" delay={150}>
            <p>
              Helena Moraes e Rafael Duarte se conheceram na faculdade e, anos depois, abriram o estúdio numa garagem convertida na
              Vila Madalena. O primeiro projeto foi uma pequena casa de fim de semana na Serra da Mantiqueira.
            </p>
            <p>
              Hoje somos uma equipe de vinte e quatro pessoas, com projetos construídos em seis estados brasileiros e em Portugal,
              mas mantemos a mesma escala humana e o mesmo cuidado artesanal dos primeiros anos.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Abordagem com imagens assimétricas */}
      <section className="border-t border-sand py-section" aria-labelledby="abordagem">
        <div className="container grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-4">
            <SectionLabel index="02">Abordagem</SectionLabel>
            <h2 id="abordagem" className="mt-8 font-serif text-4xl font-light leading-tight tracking-tight md:text-5xl">
              Escutar, desenhar, retirar.
            </h2>
            <p className="mt-8 leading-[1.8] text-ink/80">
              Cada projeto começa com longas conversas e visitas ao lugar. Desenhamos à mão antes de abrir qualquer software, e
              revisamos incansavelmente até que cada elemento tenha uma razão de existir. Acompanhamos a obra de perto, porque é lá
              que a arquitetura de fato acontece.
            </p>
          </Reveal>
          <Reveal className="md:col-span-4 md:col-start-6 md:mt-32" delay={100}>
            <Img src={images.concreteStairs} alt="Escada em concreto aparente com luz rasante" frameClassName="aspect-[3/4]" />
          </Reveal>
          <Reveal className="md:col-span-3 md:col-start-10" delay={200}>
            <Img src={images.interiorTable} alt="Mesa de madeira com objetos de design" frameClassName="aspect-[4/5]" />
          </Reveal>
        </div>
      </section>

      {/* Valores */}
      <section className="border-t border-sand py-section" aria-labelledby="valores">
        <div className="container">
          <Reveal className="mb-16 md:mb-24">
            <SectionLabel index="03">Valores</SectionLabel>
            <h2 id="valores" className="sr-only">Valores</h2>
          </Reveal>
          <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 100} className="border-t border-ink pt-6">
                <h3 className="font-serif text-3xl font-light">{v.title}</h3>
                <p className="mt-4 text-sm leading-[1.8] text-ink/75">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Equipe */}
      <section className="border-t border-sand py-section" aria-labelledby="equipe">
        <div className="container">
          <Reveal className="mb-16 grid gap-8 md:mb-24 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <SectionLabel index="04">Equipe</SectionLabel>
              <h2 id="equipe" className="mt-8 font-serif text-4xl font-light tracking-tight md:text-5xl">
                As pessoas por trás do traço
              </h2>
            </div>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 md:gap-x-10 lg:grid-cols-6">
            {team.map((m, i) => (
              <Reveal as="li" key={m.name} delay={(i % 3) * 100} className={i % 2 === 1 ? "lg:mt-16" : ""}>
                <div className="group">
                  <Img
                    src={m.photo.src}
                    alt={m.photo.alt}
                    frameClassName="aspect-[3/4]"
                    editorial={false}
                    className="grayscale transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
                  />
                  <p className="mt-4 font-serif text-xl">{m.name}</p>
                  <p className="label mt-1">{m.role}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
