import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"div"> & { asChild?: boolean };

export function Card({ asChild, className, ...props }: CardProps) {
  const Component = asChild ? Slot.Root : "div";
  return <Component data-slot="card" className={cn("min-w-0", className)} {...props} />;
}
