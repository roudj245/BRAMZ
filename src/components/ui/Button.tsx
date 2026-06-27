"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", loading, disabled, children, ...props }, ref) => {
    const base = "inline-flex items-center justify-center font-semibold uppercase tracking-widest transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 disabled:opacity-40 disabled:cursor-not-allowed";

    const variants = {
      primary: "bg-white text-black border border-white hover:bg-black hover:text-white",
      ghost:   "bg-transparent text-white border border-white hover:bg-white hover:text-black",
      danger:  "bg-transparent text-red-500 border border-red-500 hover:bg-red-500 hover:text-white",
    };

    const sizes = {
      sm: "h-9 px-4 text-xs",
      md: "h-12 px-6 text-sm",
      lg: "h-14 px-8 text-sm",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-current border-t-transparent animate-spin" />
            Chargement…
          </span>
        ) : children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
