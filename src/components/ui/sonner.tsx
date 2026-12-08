import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = (props: ToasterProps) => (
  <Sonner
    position="bottom-right"
    toastOptions={{
      unstyled: true,
      classNames: {
        toast:
          "flex w-full items-start gap-3 border border-sand bg-paper p-5 font-sans text-sm text-ink shadow-[0_1px_0_rgba(0,0,0,0.04)]",
        title: "font-serif text-xl font-light leading-tight",
        description: "mt-1 text-stone",
        error: "border-destructive/40",
      },
    }}
    {...props}
  />
);

export { Toaster };
