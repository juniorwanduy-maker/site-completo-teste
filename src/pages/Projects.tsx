import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, projects } from "@/data/projects";
import type { ProjectCategory } from "@/lib/types";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

// Padrão assimétrico: colunas, deslocamentos e proporções alternadas
const layout = [
  { col: "md:col-span-7", aspect: "landscape" as const },
  { col: "md:col-span-4 md:col-start-9 md:mt-40", aspect: "portrait" as const },
  { col: "md:col-span-5 md:col-start-2", aspect: "tall" as const },
  { col: "md:col-span-5 md:col-start-8 md:mt-24", aspect: "square" as const },
  { col: "md:col-span-4", aspect: "portrait" as const },
  { col: "md:col-span-7 md:col-start-6 md:mt-48", aspect: "landscape" as const },
];

export default function Projects() {
  useDocumentTitle("Projetos");
  const [params, setParams] = useSearchParams();
  const active = (params.get("categoria") as ProjectCategory | null) ?? null;

  const filtered = useMemo(
    () => (active ? projects.filter((p) => p.category === active) : projects),
    [active],
  );

  const select = (cat: ProjectCategory | null) => {
    if (cat) setParams({ categoria: cat }, { replace: true });
    else setParams({}, { replace: true });
  };

  return (
    <>
      <PageHeader
        label="Portfólio"
        title="Projetos"
        intro="Residências, espaços de trabalho, equipamentos culturais e interiores. Cada obra é uma resposta única a um lugar e a uma forma de viver."
      />

      <div className="container">
        <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap gap-x-8 gap-y-3 border-y border-sand py-5">
          {[null, ...categories].map((cat) => {
            const isActive = active === cat;
            const count = cat ? projects.filter((p) => p.category === cat).length : projects.length;
            return (
              <button
                key={cat ?? "todos"}
                type="button"
                aria-pressed={isActive}
                onClick={() => select(cat)}
                className={cn(
                  "font-sans text-label uppercase transition-colors duration-300 ease-soft hover:text-earth",
                  isActive ? "text-ink underline decoration-earth underline-offset-[6px]" : "text-stone",
                )}
              >
                {cat ?? "Todos"} <sup className="ml-0.5 text-[0.6rem]">{count}</sup>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {filtered.length} projetos exibidos
        </p>

        <div key={active ?? "todos"} className="grid gap-y-20 py-20 md:grid-cols-12 md:gap-x-10 md:gap-y-32 md:py-32">
          {filtered.map((p, i) => {
            const l = layout[i % layout.length];
            return (
              <Reveal key={p.slug} className={l.col} delay={(i % 2) * 120}>
                <ProjectCard project={p} index={projects.indexOf(p) + 1} aspect={l.aspect} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </>
  );
}
