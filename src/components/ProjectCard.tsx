import { Link } from "react-router-dom";
import type { Project } from "@/lib/types";
import { Img } from "./Img";
import { cn, pad } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
  /** Proporção da imagem: retrato, paisagem ou quadrada */
  aspect?: "portrait" | "landscape" | "square" | "tall";
  className?: string;
  sizes?: string;
}

const aspectClass = {
  portrait: "aspect-[4/5]",
  tall: "aspect-[3/4]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

/** Item de portfólio editorial: imagem + número, nome e categoria. */
export function ProjectCard({ project, index, aspect, className }: ProjectCardProps) {
  const ratio = aspect ?? (project.cover.orientation === "portrait" ? "portrait" : "landscape");
  return (
    <Link to={`/projetos/${project.slug}`} className={cn("group block", className)} aria-label={`${project.name}, ${project.category}, ${project.year}`}>
      <Img src={project.cover.src} alt={project.cover.alt} frameClassName={aspectClass[ratio]} />
      <div className="mt-5 flex items-baseline justify-between gap-6 border-t border-sand pt-4">
        <div className="flex items-baseline gap-5">
          <span className="font-serif text-lg text-stone">{pad(index)}</span>
          <h3 className="font-serif text-2xl font-light tracking-tight transition-colors duration-300 group-hover:text-earth md:text-3xl">
            {project.name}
          </h3>
        </div>
        <p className="label shrink-0">
          {project.category} · {project.year}
        </p>
      </div>
    </Link>
  );
}
