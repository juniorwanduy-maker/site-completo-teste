import { cn } from "@/lib/utils";

/** Rótulo editorial: número + texto em caixa alta, com fio fino. */
export function SectionLabel({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("label flex items-center gap-4", className)}>
      {index && <span className="text-ink">{index}</span>}
      <span aria-hidden className="h-px w-10 bg-sand" />
      <span>{children}</span>
    </p>
  );
}
