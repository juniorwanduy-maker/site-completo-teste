import { services } from "@/data/studio";
import { images } from "@/data/images";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Img } from "@/components/Img";
import { CtaBlock } from "@/components/CtaBlock";
import { SectionLabel } from "@/components/SectionLabel";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const steps = ["Escuta e briefing", "Estudo e conceito", "Desenvolvimento", "Obra e entrega"];

export default function Services() {
  useDocumentTitle("Serviços");
  return (
    <>
      <PageHeader
        label="O que fazemos"
        title="Serviços"
        intro="Atuamos em todas as escalas, do desenho de um móvel ao planejamento de um edifício. Em cada uma, o mesmo rigor e a mesma atenção ao essencial."
      />

      <section className="container pb-section" aria-label="Lista de serviços">
        <ol className="border-t border-ink">
          {services.map((s, i) => (
            <Reveal as="li" key={s.number} delay={i * 60} className="group border-b border-sand">
              <div className="grid gap-6 py-12 md:grid-cols-12 md:gap-10 md:py-16">
                <span className="font-serif text-2xl text-stone transition-colors duration-300 group-hover:text-earth md:col-span-1">
                  {s.number}
                </span>
                <h2 className="font-serif text-4xl font-light leading-none tracking-tight md:col-span-4 md:text-5xl">{s.title}</h2>
                <p className="leading-[1.8] text-ink/80 md:col-span-4">{s.description}</p>
                <ul className="space-y-2 md:col-span-3">
                  {s.deliverables.map((d) => (
                    <li key={d} className="label text-ink/70">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="border-t border-sand py-section" aria-labelledby="processo">
        <div className="container grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <SectionLabel>Processo</SectionLabel>
            <h2 id="processo" className="mt-8 font-serif text-4xl font-light leading-tight tracking-tight md:text-5xl">
              Um método claro, sem pressa e sem surpresas.
            </h2>
            <ol className="mt-12 space-y-0 border-t border-sand">
              {steps.map((st, i) => (
                <li key={st} className="flex items-baseline gap-6 border-b border-sand py-5">
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-2xl font-light">{st}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7" delay={150}>
            <Img src={images.drawings} alt="Plantas e croquis de projeto sobre a mesa" frameClassName="aspect-[4/5]" />
          </Reveal>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
