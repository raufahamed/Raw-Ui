import type { ReactNode } from "react";

export type ToastType = "success" | "error" | "warning" | "info";
export type ToastPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

export interface ToastOptions {
  message: ReactNode;
  type?: ToastType;
  duration?: number;
  position?: ToastPosition;
}

export interface ToastProps {
  message: ReactNode;
  type: ToastType;
  __unsafeClassName?: string;
}

export const POSTIONS: ToastPosition[] = [
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
  "bottom-center",
];
