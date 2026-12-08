const FOCUSABLE_SELECTOR = [
  "button:not(:disabled)",
  "input:not(:disabled)",
  "select:not(:disabled)",
  "textarea:not(:disabled)",
  "a[href]",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export const getFocusableElements = (container: HTMLElement) => {
  const elements = Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  );

  return {
    firstElement: elements[0] ?? null,
    lastElement: elements[elements.length - 1] ?? null,
  };
};

interface TrapFocusOptions {
  event: globalThis.KeyboardEvent;
  firstElement: HTMLElement | null;
  lastElement: HTMLElement | null;
  container: HTMLElement;
}
export const trapFocus = ({
  event,
  firstElement,
  lastElement,
  container,
}: TrapFocusOptions) => {
  if (event.key !== "Tab") return;

  // handle focus outside the dialog
  if (!container.contains(document.activeElement)) {
    event.preventDefault();
    if (event.shiftKey) {
      lastElement?.focus();
    } else {
      firstElement?.focus();
    }
    return;
  }

  // No focusable elements: keep focus on the container.
  if (!firstElement || !lastElement) {
    event.preventDefault();
    container.focus();
    return;
  }

  // Tab: move from the last element to the first.
  if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }

  // Shift + Tab: move from the first element to the last.
  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  }
};
