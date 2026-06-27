import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-[#AAA]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            "bg-[#111] border text-white text-base px-4 h-12 w-full",
            "placeholder:text-[#555] focus:outline-none transition-colors",
            error ? "border-[#FF4444]" : "border-[#222] focus:border-white",
            className
          )}
          {...props}
        />
        {error && <span className="text-xs text-[#FF4444]">{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
