import { useState } from "react";
// Load the panel styles before the dialogs so their heading styles take precedence.
import styles from "./ColorSettings.module.css";
import { colorFields } from "../constants/colorFields";
import ColorModal from "./colors/ColorModal";
import ContrastSummary from "./colors/ContrastSummary";
import PaletteModal from "./colors/PaletteModal";
import QuickPalettes from "./colors/QuickPalettes";
import type { ColorField, ColorSettingsProps } from "../types/colorPalette";
import buttonStyles from "./Button.module.css";

function ColorSettings({ colors, onSelectPalette, onUpdateColor }: ColorSettingsProps) {
  const [isPaletteOpen, setPaletteOpen] = useState(false);
  const [editingField, setEditingField] = useState<ColorField | null>(null);

  return (
    <aside className={styles.colorSettings} aria-label="Ustawienia kolorów">
      <h2>Motyw i typografia</h2>
      <h3>Paleta kolorów</h3>
      <QuickPalettes colors={colors} onSelectPalette={onSelectPalette} />
      <button
        type="button"
        className={`${buttonStyles.buttonSecondary} ${styles.showPalettes}`}
        onClick={() => setPaletteOpen(true)}
      >
        Pokaż więcej
      </button>
      <div className={styles.colorRows}>
        {colorFields.map((field) => {
          const value = colors[field.key];

          return (
            <div className={styles.colorRow} key={field.key}>
              <span>{field.label}</span>
              <button
                type="button"
                className={styles.colorValue}
                aria-label={`${field.label}: ${value}. Zmień kolor`}
                onClick={() => setEditingField(field)}
              >
                <span className={styles.colorSwatch} style={{ backgroundColor: value }} aria-hidden="true" />
                {value}
              </button>
            </div>
          );
        })}
      </div>
      <ContrastSummary colors={colors} />
      {isPaletteOpen && (
        <PaletteModal onClose={() => setPaletteOpen(false)} onSelect={onSelectPalette} />
      )}
      {editingField && (
        <ColorModal
          field={editingField}
          value={colors[editingField.key]}
          onClose={() => setEditingField(null)}
          onApply={(value) => onUpdateColor(editingField.key, value)}
        />
      )}
    </aside>
  );
}

export default ColorSettings;
