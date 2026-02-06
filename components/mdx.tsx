import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export function Callout({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-brand-100 bg-brand-50 px-6 py-4 text-slate-700",
        className
      )}
      {...props}
    />
  );
}

export function SectionHeading({
  className,
  ...props
}: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      className={cn(
        "mt-12 scroll-m-20 text-2xl font-semibold tracking-tight text-slate-900",
        className
      )}
      {...props}
    />
  );
}

export const mdxComponents = {
  Callout,
  SectionHeading,
  h2: SectionHeading,
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a {...props} className="text-brand-700 underline" />
  )
};
