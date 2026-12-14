import type { ComponentProps } from "react";

const variants = {
  gold: "bg-gold text-night hover:bg-[#e6c67e]",
  outline: "text-day ring-1 ring-inset ring-white/25 hover:bg-white/10",
};

type Props = ComponentProps<"a"> & { variant?: keyof typeof variants };

export function ButtonLink({ variant = "gold", className = "", ...props }: Props) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-6 font-medium transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
