import { Link, useParams } from "react-router-dom";
import { getNextProject, getProject } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { Img } from "@/components/Img";
import { SectionLabel } from "@/components/SectionLabel";
import { cn } from "@/lib/utils";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug = "" } = useParams();
  const project = getProject(slug);
  useDocumentTitle(project?.name);

  if (!project) return <NotFound />;
  const next = getNextProject(project.slug);

  const meta = [
    { label: "Ano", value: project.year },
    { label: "Local", value: project.location },
    { label: "Área", value: project.area },
    { label: "Categoria", value: project.category },
    { label: "Cliente", value: project.client },
  ];

  return (
    <article>
      <header className="container pb-12 pt-40 md:pb-16 md:pt-52">
        <Reveal>
          <Link to="/projetos" className="label transition-colors hover:text-earth">
            ← Projetos
          </Link>
          <h1 className="mt-10 text-display font-light">{project.name}</h1>
          <p className="label mt-6">
            {project.category} · {project.location} · {project.year}
          </p>
        </Reveal>
      </header>

      <Reveal className="container">
        <Img
          src={project.cover.src}
          alt={project.cover.alt}
          loading="eager"
          editorial={false}
          frameClassName="aspect-[4/3] md:aspect-[21/9]"
        />
      </Reveal>

      <section className="container grid gap-16 py-section md:grid-cols-12">
        <Reveal as="aside" className="md:col-span-3">
          <dl className="divide-y divide-sand border-y border-sand md:sticky md:top-28">
            {meta.map((m) => (
              <div key={m.label} className="flex justify-between gap-4 py-4 md:block">
                <dt className="label">{m.label}</dt>
                <dd className="text-sm md:mt-1">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6">
          <Reveal>
            <p className="font-serif text-3xl font-light leading-snug tracking-tight md:text-4xl">{project.summary}</p>
          </Reveal>
          <Reveal className="mt-12 max-w-xl space-y-6 leading-[1.8] text-ink/80" delay={120}>
            {project.description.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Galeria vertical com respiro */}
      <section aria-label="Galeria" className="container space-y-20 pb-section md:space-y-40">
        {project.gallery.map((img, i) => {
          const portrait = img.orientation === "portrait";
          return (
            <Reveal
              as="figure"
              key={img.src}
              className={cn(
                portrait ? "md:w-5/12" : "md:w-9/12",
                portrait ? (i % 2 ? "md:ml-[8%]" : "md:ml-auto md:mr-[8%]") : i % 2 ? "md:ml-auto" : "",
              )}
            >
              <Img
                src={img.src}
                alt={img.alt}
                editorial={false}
                frameClassName={portrait ? "aspect-[4/5]" : "aspect-[3/2]"}
              />
              <figcaption className="label mt-4">
                {String(i + 1).padStart(2, "0")} · {img.alt}
              </figcaption>
            </Reveal>
          );
        })}
      </section>

      {/* Próximo projeto */}
      <Link to={`/projetos/${next.slug}`} className="group block border-t border-sand">
        <div className="container grid items-center gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <SectionLabel>Próximo projeto</SectionLabel>
            <p className="mt-8 font-serif text-5xl font-light tracking-tight transition-colors duration-300 group-hover:text-earth md:text-7xl">
              {next.name} <span aria-hidden className="inline-block transition-transform duration-500 ease-soft group-hover:translate-x-3">→</span>
            </p>
            <p className="label mt-4">{next.category} · {next.year}</p>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <Img src={next.cover.src} alt={next.cover.alt} frameClassName="aspect-[3/2]" />
          </div>
        </div>
      </Link>
    </article>
  );
}
