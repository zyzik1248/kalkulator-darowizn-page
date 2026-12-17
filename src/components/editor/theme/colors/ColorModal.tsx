import { useState } from "react";
import { contrastRatio, MIN_TEXT_CONTRAST } from "../../../../utils/contrast";
import Modal from "../../../ui/Modal";
import type { ColorModalProps } from "../../../../types/colorPalette";
import buttonStyles from "../../shared/Button.module.css";
import styles from "./ColorDialogs.module.css";

function ColorModal({ label, suggestions, value, onClose, onApply }: ColorModalProps) {
  const [draft, setDraft] = useState(value);
  const isValidHex = /^#[0-9a-fA-F]{6}$/.test(draft);

  const sampleColor = isValidHex ? draft : value;
  const sampleStyle = {
    backgroundColor: sampleColor,
    color: contrastRatio(sampleColor, "#FFFFFF") >= MIN_TEXT_CONTRAST ? "#FFFFFF" : "#1A1B22",
  };
  const message = isValidHex
    ? {
        className: styles.colorMessageValid,
        title: "Podgląd wybranego koloru",
        description: "Po zastosowaniu sprawdź kontrast konkretnych elementów.",
      }
    : {
        className: styles.colorMessageError,
        title: "Nieprawidłowy kod koloru",
        description: "Wpisz znak # i sześć cyfr lub liter A–F, np. #C62D1F.",
      };

  function handleApply() {
    onApply(draft.toUpperCase());
    onClose();
  }

  return (
    <Modal title={`Kolor: ${label}`} onClose={onClose} className={styles.singleColorModal}>
      <p className={styles.modalDescription}>
        Wybierz kolor swojej marki. Zastosujemy go do elementów kalkulatora.
      </p>
      <div className={styles.colorSample} style={sampleStyle}>
        <strong>Aa</strong>
        <span>Fundacja Dobra Wola</span>
      </div>
      <label className={styles.hexLabel} htmlFor="hex-color">Kolor HEX</label>
      <input
        id="hex-color"
        className={styles.hexInput}
        value={draft}
        maxLength={7}
        spellCheck={false}
        autoComplete="off"
        onChange={(event) => setDraft(event.target.value)}
        aria-invalid={!isValidHex}
        aria-describedby="hex-message"
      />
      <div className={styles.colorSuggestions}>
        {[...new Set(suggestions)].map((color) => (
          <button type="button" key={color} onClick={() => setDraft(color)}>
            {color}
          </button>
        ))}
      </div>
      <div id="hex-message" className={`${styles.colorMessage} ${message.className}`} role="status">
        <strong>{message.title}</strong>
        <span>{message.description}</span>
      </div>
      <div className={styles.modalActions}>
        <button type="button" className={buttonStyles.buttonSecondary} onClick={onClose}>
          Anuluj
        </button>
        <button type="button" className={styles.buttonPrimary} disabled={!isValidHex} onClick={handleApply}>
          Zastosuj kolor
        </button>
      </div>
    </Modal>
  );
}

export default ColorModal;
