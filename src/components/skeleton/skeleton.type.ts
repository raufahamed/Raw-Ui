import type { HtmlHTMLAttributes } from "react";

type skeletonVariant = "text" | "circular" | "rectangular";

type skeletonAnimation = "pulse" | "wave" | false;

export interface SkeletonProps extends Omit<
  HtmlHTMLAttributes<HTMLSpanElement>,
  "className"
> {
  variant?: skeletonVariant;
  animation?: skeletonAnimation;
  width?: number | string;
  height?: number | string;
  __unsafeClassName?: string;
}
