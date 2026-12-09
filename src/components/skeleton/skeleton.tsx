import { forwardRef } from "react";
import type { SkeletonProps } from "./skeleton.type";
import clsx from "clsx";
import { skeletonStyles } from "./skeleton.style";
import "./skeleton.css";

export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(
  (props, ref) => {
    const {
      variant = "text",
      animation = "pulse",
      width,
      height,
      __unsafeClassName,
      style,
      ...restProps
    } = props;

    const className = clsx(
      skeletonStyles({
        variant,
        animation,
      }),
      __unsafeClassName,
    );

    const customStyles = {
      ...style,
      ...(width !== undefined && {
        width: typeof width === "number" ? `${width}px` : width,
      }),
      ...(height !== undefined && {
        height: typeof height === "number" ? `${height}px` : height,
      }),
    };

    return (
      <span
        {...restProps}
        ref={ref}
        aria-hidden="true"
        className={className}
        style={customStyles}
      />
    );
  },
);
