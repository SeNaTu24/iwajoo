import * as React from "react";

import { cn } from "@/lib/utils";

type ContainerSize = "wide" | "default" | "narrow" | "measure";

const sizeClasses: Record<ContainerSize, string> = {
  wide: "max-w-wide",
  default: "max-w-default",
  narrow: "max-w-narrow",
  measure: "max-w-measure",
};

type PageContainerProps = React.HTMLAttributes<HTMLElement> & {
  size?: ContainerSize;
  as?: React.ElementType;
};

export function PageContainer({
  size = "default",
  as: Tag = "div",
  className,
  children,
  ...rest
}: PageContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full px-5 md:px-6 lg:px-12", sizeClasses[size], className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
