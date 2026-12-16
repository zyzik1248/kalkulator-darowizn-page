import { useEffect, useId, useRef } from "react";
import type { ModalProps } from "../types/modal";
import styles from "./Modal.module.css";

function Modal({ title, onClose, children, className = "" }: ModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!returnFocusRef.current && document.activeElement instanceof HTMLElement) {
      returnFocusRef.current = document.activeElement;
    }
    dialog.showModal();
    return () => {
      dialog.close();
      returnFocusRef.current?.focus();
    };
  }, []);

  return (
    <dialog ref={dialogRef} className={`${styles.modal} ${className}`} aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className={styles.modalHeader}>
        <h2 id={titleId}>{title}</h2>
        <button type="button" className={styles.modalClose} aria-label="Zamknij okno" onClick={onClose}>×</button>
      </div>
      {children}
    </dialog>
  );
}

export default Modal;
