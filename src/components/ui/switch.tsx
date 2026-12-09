"use client";

import type { ComponentProps } from "react";
import { Switch as SwitchPrimitive } from "radix-ui";

type SwitchProps = ComponentProps<typeof SwitchPrimitive.Root> & {
  thumbClassName?: string;
};

export function Switch({ children, thumbClassName, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root data-slot="switch" {...props}>
      {children}
      <SwitchPrimitive.Thumb data-slot="switch-thumb" className={thumbClassName} />
    </SwitchPrimitive.Root>
  );
}
