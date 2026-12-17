import { paletteEntries } from "../../../../constants/colorPalettes";
import Modal from "../../../ui/Modal";
import type { ColorPalette, PaletteModalProps } from "../../../../types/colorPalette";
import buttonStyles from "../../shared/Button.module.css";
import styles from "./ColorDialogs.module.css";

type PaletteCardProps = {
  selected: boolean;
  name: string;
  colors: ColorPalette;
  onSelect: (colors: ColorPalette) => void;
};

function PaletteCard({ name, colors, selected, onSelect }: PaletteCardProps) {
  const { accent, background, card, text, border } = colors;
  const swatches = [accent, background, card, text, border];

  return (
    <button
      type="button"
      className={styles.paletteCard}
      aria-label={`Wybierz paletę ${name}`}
      aria-pressed={selected}
      onClick={() => onSelect(colors)}
    >
      <span className={styles.paletteSample} style={{ backgroundColor: background }}>
        <span className={styles.paletteSampleInner} style={{ backgroundColor: card, color: text }}>
          <strong>Aa</strong>
          <span className={styles.sampleButton} style={{ backgroundColor: accent }}>Pomagam</span>
        </span>
      </span>
      <span className={styles.paletteCardCaption}>
        <strong>{name}</strong>
        <span>{selected ? "Wybrana" : "Wybierz →"}</span>
      </span>
      <span className={styles.paletteStripes} aria-hidden="true">
        {swatches.map((color, index) => (
          <span key={index} style={{ backgroundColor: color }} />
        ))}
      </span>
    </button>
  );
}

function PaletteModal({ selected, onClose, onSelect }: PaletteModalProps) {
  function handleSelect(colors: ColorPalette) {
    onSelect(colors);
    onClose();
  }

  return (
    <Modal title="Wybierz paletę kolorów" onClose={onClose} className={styles.paletteModal}>
      <p className={styles.modalDescription}>Dziewięć gotowych zestawów. Wybierz paletę, aby zastosować jej kolory.</p>
      <div className={styles.paletteGrid}>
        {paletteEntries.map(({ key, name, colors }) => (
          <PaletteCard key={key} name={name} colors={colors} selected={key === selected} onSelect={handleSelect} />
        ))}
      </div>
      <p className={styles.modalFootnote}>Kolory możesz później zmienić osobno. Font i kształt elementów pozostają bez zmian.</p>
      <button type="button" className={`${buttonStyles.buttonSecondary} ${styles.modalCancel}`} onClick={onClose}>Anuluj</button>
    </Modal>
  );
}

export default PaletteModal;
