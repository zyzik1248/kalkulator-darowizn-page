import { useId, useRef } from "react";
import { maxFontFileSizeMB } from "../../../../utils/customFont";
import type { ReactNode, Ref } from "react";
import modalStyles from "./FontModal.module.css";
import styles from "./CustomFontForm.module.css";

type Props = {
  isReplacement: boolean;
  buttonRef: Ref<HTMLButtonElement>;
  onSelect: (files: File[]) => void;
  errorSummary?: string;
  alertId?: string;
  children: ReactNode;
};

function FontDropZone({ isReplacement, buttonRef, onSelect, errorSummary, alertId, children }: Props) {
  const hintId = useId();
  const fileInput = useRef<HTMLInputElement>(null);

  return (
    <div
      className={styles.dropZone}
      onDragOver={(event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
      }}
      onDrop={(event) => {
        event.preventDefault();
        onSelect(Array.from(event.dataTransfer.files));
      }}
    >
      <strong>{errorSummary || (isReplacement ? "Wybierz nowe pliki WOFF2" : "Przeciągnij pliki tutaj")}</strong>
      <p id={hintId} className={modalStyles.hint}>
        {errorSummary ? "Wybierz poprawne pliki, aby kontynuować."
          : `WOFF2 · do ${maxFontFileSizeMB} MB na plik. Wybierz jeden font lub dwa pliki w kolejności Regular (400), SemiBold (600).`}
      </p>
      <input
        ref={fileInput}
        type="file"
        accept=".woff2,font/woff2"
        multiple
        hidden
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []);
          event.currentTarget.value = "";
          onSelect(files);
        }}
      />
      <button
        ref={buttonRef}
        className={isReplacement && !errorSummary ? modalStyles.applyButton : modalStyles.secondaryButton}
        type="button"
        aria-describedby={alertId ? `${hintId} ${alertId}` : hintId}
        onClick={() => fileInput.current?.click()}
      >
        {errorSummary ? "Wybierz inny plik" : "Wybierz pliki"}
      </button>
      {children}
    </div>
  );
}

export default FontDropZone;
