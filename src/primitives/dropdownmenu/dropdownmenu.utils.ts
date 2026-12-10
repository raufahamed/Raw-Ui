import type { KeyboardEvent as ReactKeyboardEvent } from "react";

interface HandleMenuNavigationProps {
  event: ReactKeyboardEvent;
  container: HTMLElement;
}

export const getMenuItems = (container: HTMLElement) => {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      [
        '[role="menuitem"]:not([aria-disabled="true"])',
        '[role="menuitemcheckbox"]:not([aria-disabled="true"])',
        '[role="menuitemradio"]:not([aria-disabled="true"])',
      ].join(","),
    ),
  );
};

export const handleMenuNavigation = ({
  event,
  container,
}: HandleMenuNavigationProps) => {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

  const items = Array.from(
    container.querySelectorAll<HTMLElement>(
      [
        '[role="menuitem"]:not([aria-disabled="true"])',
        '[role="menuitemcheckbox"]:not([aria-disabled="true"])',
        '[role="menuitemradio"]:not([aria-disabled="true"])',
      ].join(","),
    ),
  );

  if (items.length === 0) return;

  event.preventDefault();

  const currentIndex = items.indexOf(document.activeElement as HTMLElement);

  let nextIndex: number;

  if (currentIndex === -1) {
    nextIndex = event.key === "ArrowDown" ? 0 : items.length - 1;
  } else if (event.key === "ArrowDown") {
    nextIndex = (currentIndex + 1) % items.length;
  } else {
    nextIndex = (currentIndex - 1 + items.length) % items.length;
  }

  items[nextIndex].focus();
};
