import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

const buttonVariants = cva("disabled:pointer-events-none disabled:opacity-50", {
  variants: {
    variant: {
      default: "inline-flex items-center justify-center rounded-sm bg-accent text-white",
      outline: "inline-flex items-center justify-center rounded-sm border border-border",
      studio: null,
    },
    size: {
      default: "min-h-11 gap-2 px-4 text-sm font-medium",
      icon: "size-11",
      auto: null,
    },
  },
  defaultVariants: { variant: "default", size: "default" },
});

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants> & {
  asChild?: boolean;
};

export function Button({ asChild, variant, size, className, type = "button", ...props }: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";

  return (
    <Component
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      type={asChild ? undefined : type}
      {...props}
    />
  );
}
