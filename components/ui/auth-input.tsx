import * as React from "react";
import { cn } from "@/lib/utils";

export function AuthInput({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "w-full h-12 px-3 pl-11 pr-11 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition",
        className,
      )}
      {...props}
    />
  );
}
