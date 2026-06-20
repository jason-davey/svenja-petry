import { type ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "crimson" | "outline-crimson" | "ghost";
type Size = "default" | "sm";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: false; // simplified — use <a> directly for links
}

const variantClasses: Record<Variant, string> = {
  crimson:
    "bg-crimson text-white hover:bg-crimson-light",
  "outline-crimson":
    "border border-crimson text-crimson bg-transparent hover:bg-crimson hover:text-white",
  ghost:
    "bg-transparent text-crimson hover:text-crimson-light hover:underline",
};

const sizeClasses: Record<Size, string> = {
  default: "px-6 py-3 text-sm",
  sm: "px-4 py-2 text-xs",
};

const base =
  "inline-flex items-center justify-center rounded-lg font-sans font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "crimson", size = "default", className = "", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
export type { ButtonProps };
