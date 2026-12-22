import { useRef } from "react";
import Modal from "../../ui/Modal";
import { previewSteps, type PreviewStep } from "./previewSteps";
import styles from "./PreviewStepModal.module.css";

type Props = {
  current: PreviewStep["id"];
  skippedSteps: PreviewStep["id"][];
  onSelect: (step: PreviewStep) => void;
  onClose: () => void;
};

function PreviewStepModal({ current, skippedSteps, onSelect, onClose }: Props) {
  const currentButton = useRef<HTMLButtonElement>(null);

  return (
    <Modal title="Sprawdź każdy krok" className={styles.modal} onClose={onClose} initialFocus={currentButton}>
      <p className={styles.description}>
        Zobacz, jak ustawiony wygląd działa w kolejnych krokach kalkulatora.
        Brakujące dane uzupełnimy przykładowymi wartościami.
      </p>
      <div className={styles.steps}>
        {previewSteps.map((step) => (
          <button
            key={step.id}
            type="button"
            className={styles.step}
            disabled={skippedSteps.includes(step.id)}
            ref={step.id === current ? currentButton : undefined}
            aria-current={step.id === current ? "step" : undefined}
            onClick={() => onSelect(step)}
          >
            {step.id} · {step.label}
            {skippedSteps.includes(step.id) && " (pomijany przy podatku liniowym)"}
          </button>
        ))}
      </div>
    </Modal>
  );
}

export default PreviewStepModal;
