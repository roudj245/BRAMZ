import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "stock" | "out";
  className?: string;
}

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-[#1A1A1A] border border-[#333] text-white",
    stock:   "bg-[#1A1A1A] border border-[#333] text-white",
    out:     "bg-[#1A1A1A] border border-[#333] text-[#555] line-through",
  };

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium uppercase tracking-wider",
      variants[variant],
      className
    )}>
      {variant === "stock" && (
        <span className="w-1.5 h-1.5 bg-[#33CC66] rounded-full flex-shrink-0" />
      )}
      {children}
    </span>
  );
}
