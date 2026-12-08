import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

/** Cabeçalho editorial padrão das páginas internas. */
export function PageHeader({ label, title, intro }: { label: string; title: React.ReactNode; intro?: string }) {
  return (
    <header className="container pb-16 pt-40 md:pb-24 md:pt-56">
      <Reveal>
        <SectionLabel>{label}</SectionLabel>
        <h1 className="mt-8 max-w-5xl text-display-sm font-light">{title}</h1>
        {intro && <p className="mt-10 max-w-xl text-lg leading-relaxed text-ink/75 md:ml-[33%]">{intro}</p>}
      </Reveal>
    </header>
  );
}
