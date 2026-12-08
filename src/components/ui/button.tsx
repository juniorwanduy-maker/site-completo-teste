import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-3 whitespace-nowrap font-sans text-label uppercase transition-colors duration-300 ease-soft disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Botão de borda fina, preenche em preto no hover
        outline: "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
        solid: "border border-ink bg-ink text-paper hover:border-earth hover:bg-earth",
        // Link sublinhado
        link: "link-underline px-0 text-ink",
      },
      size: {
        default: "h-12 px-8",
        lg: "h-14 px-10",
        none: "",
      },
    },
    defaultVariants: { variant: "outline", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
