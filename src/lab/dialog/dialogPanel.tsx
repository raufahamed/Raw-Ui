import { useId } from "react";

import { CloseIcon } from "@/common/icons/CloseIcon";
import { Dialog } from "@components/dialog";
import { dialogPanelStyles } from "./dialogPanel.style";
import type { DialogPanelProps } from "./dialogPanel.type";
import "./dialogPanel.css";

export const DialogPanel = (props: DialogPanelProps) => {
  const {
    open,
    defaultOpen,
    onOpenChange,

    triggerLabel: trigger,
    triggerVariant = "primary",
    triggerSize = "medium",

    title,
    description,
    children,
    footer,

    ...rest
  } = props;

  const titleId = useId();
  const descriptionId = useId();

  const styles = dialogPanelStyles();

  return (
    <Dialog open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Dialog.Trigger variant={triggerVariant} size={triggerSize}>
        {trigger}
      </Dialog.Trigger>

      <Dialog.Overlay />

      <Dialog.Content
        {...rest}
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
      >
        <Dialog.Close aria-label="Close dialog">
          <CloseIcon width={18} height={18} />
        </Dialog.Close>

        <div>
          <h2 id={titleId} className={styles.title()}>
            {title}
          </h2>

          {description && (
            <p id={descriptionId} className={styles.description()}>
              {description}
            </p>
          )}
        </div>

        {children && <div className={styles.body()}>{children}</div>}

        {footer && <div className={styles.footer()}>{footer}</div>}
      </Dialog.Content>
    </Dialog>
  );
};
