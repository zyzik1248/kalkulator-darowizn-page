import { useState } from "react";
import { ChevronDown } from "lucide-react";
import PreviewStepModal from "./PreviewStepModal";
import { previewSteps, type PreviewState } from "./previewSteps";
import styles from "./PreviewStepSelector.module.css";

type Props = {
  preview: PreviewState;
  onSelect: (step: PreviewState["step"]) => void;
};

function PreviewStepSelector({ preview, onSelect }: Props) {
  const step = previewSteps[preview.step - 1];
  const [isOpen, setOpen] = useState(false);

  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <p role="status">
          {preview.hasExampleData ? "Przykładowe dane · krok" : "Krok"} {step.id} z {previewSteps.length}
        </p>
        <button
          type="button"
          className={styles.trigger}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={() => setOpen(true)}
        >
          Krok {step.id} - {step.label.toLowerCase()}
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      </div>
      {isOpen && (
        <PreviewStepModal
          current={step.id}
          skippedSteps={preview.skippedSteps}
          onClose={() => setOpen(false)}
          onSelect={(next) => {
            onSelect(next.id);
            setOpen(false);
          }}
        />
      )}
    </footer>
  );
}

export default PreviewStepSelector;
