import React from "react";
import { cn } from "@/lib/utils";

interface PageHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  heading: string;
  subheading?: string;
  children?: React.ReactNode;
}

export function PageHeading({
  heading,
  subheading,
  children,
  className,
  ...props
}: PageHeadingProps) {
  return (
    <div className={cn("py-12 md:py-16 px-4 text-center", className)} {...props}>
      <div className="container mx-auto">
        {children && <div className="mb-6 flex justify-center">{children}</div>}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">{heading}</h1>
        {subheading && (
          <p className="text-xl md:text-2xl max-w-2xl mx-auto text-slate-700">
            {subheading}
          </p>
        )}
      </div>
    </div>
  );
}