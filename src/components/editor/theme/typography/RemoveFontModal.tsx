import Modal from "../../../ui/Modal";
import styles from "./FontModal.module.css";

type Props = {
  onCancel: () => void;
  onConfirm: () => void;
};

function RemoveFontModal({ onCancel, onConfirm }: Props) {
  return (
    <Modal title="Usunąć własny font?" onClose={onCancel} className={styles.modal}>
      <div className={styles.body}>
        <p className={styles.intro}>
          W szkicu przywrócimy Schibsted Grotesk. Kolory i pozostałe ustawienia zostaną zachowane.
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.secondaryButton} onClick={onCancel}>
            Zachowaj font
          </button>
          <button type="button" className={styles.applyButton} onClick={onConfirm}>
            Usuń i przywróć domyślny
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default RemoveFontModal;
