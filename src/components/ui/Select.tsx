import { SelectHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, id, options, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-xs font-medium uppercase tracking-wider text-[#AAA]">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={id}
            className={cn(
              "bg-[#111] border text-white text-base px-4 h-12 w-full appearance-none",
              "focus:outline-none transition-colors pr-10",
              error ? "border-[#FF4444]" : "border-[#222] focus:border-white",
              className
            )}
            {...props}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value} className="bg-[#111]">
                {o.label}
              </option>
            ))}
          </select>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#AAA]">▾</span>
        </div>
        {error && <span className="text-xs text-[#FF4444]">{error}</span>}
      </div>
    );
  }
);

Select.displayName = "Select";
export default Select;
