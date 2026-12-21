import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "text" | "gold";
  size?: "sm" | "md" | "lg";
  isMagnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isMagnetic: _isMagnetic = false, ...props }, ref) => {
    const variants = {
      primary: "bg-warm-brown text-cream hover:bg-deep-gold transition-colors",
      outline: "border border-warm-brown text-warm-brown hover:bg-warm-brown hover:text-cream transition-colors",
      text: "text-warm-brown hover:underline",
      gold: "bg-champagne text-warm-brown hover:bg-deep-gold hover:text-cream transition-colors",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-champagne focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
