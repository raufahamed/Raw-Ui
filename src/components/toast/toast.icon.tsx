import type { SVGProps } from "react";
import type { ToastType } from "./toast.type";

interface ToastIconProps extends SVGProps<SVGSVGElement> {
  type: ToastType;
}

export const ToastIcon = ({ type, ...props }: ToastIconProps) => {
  const commonProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    ...props,
  };

  switch (type) {
    case "success":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="m8 12 3 3 5-6" />
        </svg>
      );

    case "error":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="m15 9-6 6m0-6 6 6" />
        </svg>
      );

    case "warning":
      return (
        <svg {...commonProps}>
          <path d="M10.3 3.9 2.5 17.5A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.5L13.7 3.9a2 2 0 0 0-3.4 0Z" />
          <path d="M12 9v4m0 3h.01" />
        </svg>
      );

    case "info":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 11v5m0-8h.01" />
        </svg>
      );
  }
};
