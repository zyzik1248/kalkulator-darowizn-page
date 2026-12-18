import type { ReactNode, RefObject } from "react";

export type ModalProps = {
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  initialFocus?: RefObject<HTMLElement | null>;
};
