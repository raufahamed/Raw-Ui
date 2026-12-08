import { tv } from "tailwind-variants";

export const dialogPanelStyles = tv({
  slots: {
    title: `
      text-[length:var(--dialog-panel-title-font-size)]
      font-[var(--dialog-panel-title-font-weight)]
      leading-[var(--dialog-panel-title-line-height)]
      text-[var(--dialog-panel-title-color)]
    `,

    description: `
      mt-[var(--dialog-panel-description-margin-top)]
      text-[length:var(--dialog-panel-description-font-size)]
      leading-[var(--dialog-panel-description-line-height)]
      text-[var(--dialog-panel-description-color)]
    `,

    body: `
      mt-[var(--dialog-panel-body-margin-top)]
    `,

    footer: `
      mt-[var(--dialog-panel-footer-margin-top)]
      flex justify-end
      gap-[var(--dialog-panel-footer-gap)]
    `,
  },
});
