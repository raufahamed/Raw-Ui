import type { ContentAlign, ContentSide } from "./popover.types";

interface GetAvailableSpaceProps {
  triggerRect: DOMRect;
  contentRect: DOMRect;
}

interface GetAvailableSpaceProps {
  triggerRect: DOMRect;
  contentRect: DOMRect;
}

export const getAvailableSpace = ({
  triggerRect,
  contentRect,
}: GetAvailableSpaceProps) => {
  const viewportHeight = window.innerHeight;
  const viewportWidth = window.innerWidth;

  return {
    top: {
      available: triggerRect.top,
      required: contentRect.height,
    },
    bottom: {
      available: viewportHeight - triggerRect.bottom,
      required: contentRect.height,
    },
    left: {
      available: triggerRect.left,
      required: contentRect.width,
    },
    right: {
      available: viewportWidth - triggerRect.right,
      required: contentRect.width,
    },
  };
};

type PopoverSide = "top" | "bottom" | "left" | "right";

interface GetPopoverSideProps {
  side: PopoverSide;
  space: ReturnType<typeof getAvailableSpace>;
}

export const getPopoverSide = ({
  side,
  space,
}: GetPopoverSideProps): PopoverSide => {
  const oppositeSide: Record<PopoverSide, PopoverSide> = {
    top: "bottom",
    bottom: "top",
    left: "right",
    right: "left",
  };

  const currentSpace = space[side];
  const oppositeSpace = space[oppositeSide[side]];

  if (currentSpace.available >= currentSpace.required) {
    return side;
  }

  if (oppositeSpace.available >= oppositeSpace.required) {
    return oppositeSide[side];
  }

  return side;
};

interface GetPopoverPositionProps {
  triggerRect: DOMRect;
  contentRect: DOMRect;
  side: ContentSide;
  align: ContentAlign;
  sideOffset: number;
}

export const getPopoverPosition = ({
  triggerRect,
  contentRect,
  side,
  align,
  sideOffset,
}: GetPopoverPositionProps) => {
  let top = 0;
  let left = 0;

  // position based on the side
  switch (side) {
    case "bottom":
      top = triggerRect.bottom + sideOffset;
      break;
    case "top":
      top = triggerRect.top - contentRect.height - sideOffset;
      break;
    case "right":
      left = triggerRect.right + sideOffset;
      break;
    case "left":
      left = triggerRect.left - contentRect.width - sideOffset;
      break;
  }

  if (side === "top" || side === "bottom") {
    if (align === "start") left = triggerRect.left;
    if (align === "center") {
      left = triggerRect.left + (triggerRect.width - contentRect.width) / 2;
    }
    if (align === "end") left = triggerRect.right - contentRect.width;
  } else {
    if (align === "start") top = triggerRect.top;
    if (align === "end") top = triggerRect.bottom - contentRect.height;
    if (align === "center") {
      top = triggerRect.top + (triggerRect.height - contentRect.height) / 2;
    }
  }

  return { top, left };
};
