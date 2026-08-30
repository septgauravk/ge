import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BrandWordmarkProps = HTMLAttributes<HTMLSpanElement>;

export function BrandWordmark({ className, ...props }: BrandWordmarkProps) {
  return <span className={cn("brand-wordmark", className)} {...props}><span>mywebco</span><b aria-hidden="true">.</b></span>;
}
