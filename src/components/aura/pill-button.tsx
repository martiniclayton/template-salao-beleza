import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const pillButtonVariants = cva(
  "aura-btn inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-sm font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-calm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-primary/85",
        light:
          "bg-card text-foreground shadow-sm [@media(hover:hover)_and_(pointer:fine)]:hover:bg-card/90",
        glass:
          "border border-black/10 bg-white/75 text-neutral-900 shadow-sm backdrop-blur-md [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/90",
        outline:
          "border border-input bg-transparent text-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type PillButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof pillButtonVariants>;

export const PillButton = forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, variant, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(pillButtonVariants({ variant }), className)}
      {...props}
    />
  ),
);
PillButton.displayName = "PillButton";
