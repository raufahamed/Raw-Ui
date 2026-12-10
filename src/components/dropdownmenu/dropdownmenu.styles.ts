import { tv } from "tailwind-variants";

export const dropdownMenuStyles = tv({
  slots: {
    content: `
      z-[var(--dropdown-menu-z-index)]
      flex flex-col
      min-w-[var(--dropdown-menu-min-width)]
      max-w-[var(--dropdown-menu-max-width)]
      gap-[var(--dropdown-menu-gap)]
      rounded-[var(--dropdown-menu-border-radius)]
      border-[length:var(--dropdown-menu-border-width)]
      border-[color:var(--dropdown-menu-border-color)]
      bg-[color:var(--dropdown-menu-background)]
      p-[var(--dropdown-menu-padding)]
    `,

    item: `
      dropdownmenu-item
      flex w-full items-center
      gap-[var(--dropdown-menu-item-gap)]
      rounded-[var(--dropdown-menu-item-border-radius)]
      px-[var(--dropdown-menu-item-padding-x)]
      py-[var(--dropdown-menu-item-padding-y)]
      hover:bg-[var(--dropdown-menu-item-hover-background)]
      data-[selected=true]:bg-[var(--dropdown-menu-item-selected-background)]
      data-[selected=true]:hover:bg-[var(--dropdown-menu-item-selected-background)]
      active:bg-[var(--dropdown-menu-item-active-background)]

      cursor-pointer
      focus-visible:outline-2
      focus-visible:outline-offset-2
      disabled:cursor-not-allowed
      disabled:opacity-[var(--dropdown-menu-item-disabled-opacity)]
    `,

    itemSpace: "flex items-center gap-2",

    separator: `
      my-[var(--dropdown-menu-separator-margin)]
      h-px
      bg-[var(--dropdown-menu-separator-color)]
    `,
  },
});
