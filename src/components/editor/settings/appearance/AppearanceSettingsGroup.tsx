import { useRef, useState, type ReactNode } from "react";
import Modal from "../../../ui/Modal";
import { PixelDraftContext, usePixelDrafts } from "../../shared/pixelDrafts";
import styles from "./AppearanceSettingsGroup.module.css";

type Props = {
  children: ReactNode;
  isDefault: boolean;
  onReset: () => void;
};

function AppearanceSettingsGroup({ children, isDefault, onReset }: Props) {
  const drafts = usePixelDrafts();
  const [confirming, setConfirming] = useState(false);
  const cancelButton = useRef<HTMLButtonElement>(null);
  const disabled = isDefault && Object.keys(drafts.values).length === 0;

  function reset() {
    drafts.clear();
    onReset();
    setConfirming(false);
  }

  return (
    <PixelDraftContext.Provider value={drafts}>
      {children}
      <button
        type="button"
        className={styles.reset}
        disabled={disabled}
        aria-haspopup="dialog"
        onClick={() => setConfirming(true)}
      >
        Przywróć domyślne
      </button>
      {confirming && (
        <Modal
          title="Przywrócić domyślny wygląd?"
          className={styles.modal}
          initialFocus={cancelButton}
          onClose={() => setConfirming(false)}
        >
          <p>
            Stracisz zmiany w ustawieniach rozmiaru widgetu, przycisków, pól i karty kalkulatora.
            Motyw i typografia pozostaną bez zmian.
          </p>
          <div className={styles.actions}>
            <button type="button" ref={cancelButton} onClick={() => setConfirming(false)}>
              Anuluj
            </button>
            <button type="button" className={styles.confirm} onClick={reset}>
              Przywróć domyślne
            </button>
          </div>
        </Modal>
      )}
    </PixelDraftContext.Provider>
  );
}

export default AppearanceSettingsGroup;
