import { useState } from "react";
import { colorFields } from "../constants/colorFields";
import { colorPalettes, paletteEntries } from "../constants/colorPalettes";
import ColorModal from "./colors/ColorModal";
import ContrastSummary from "./colors/ContrastSummary";
import PaletteModal from "./colors/PaletteModal";
import QuickPalettes from "./colors/QuickPalettes";
import type { ColorField, ColorSettingsProps } from "../types/colorPalette";
import buttonStyles from "./Button.module.css";
import styles from "./ColorSettings.module.css";

function ColorSettings({ colors, buttonContrast, onSelectPalette, onUpdateColor }: ColorSettingsProps) {
  const [isPaletteOpen, setPaletteOpen] = useState(false);
  const [editingField, setEditingField] = useState<ColorField | null>(null);
  const selectedPalette = paletteEntries.find(({ colors: palette }) =>
    colorFields.every(({ key }) => palette[key] === colors[key].toUpperCase()),
  );

  return (
    <aside className={styles.colorSettings} aria-label="Ustawienia kolorów">
      <h2>Motyw i typografia</h2>
      <h3>Paleta kolorów</h3>
      <QuickPalettes selected={selectedPalette?.key} onSelectPalette={onSelectPalette} />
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
            <button
              type="button"
              key={field.key}
              className={styles.colorRow}
              aria-label={`${field.label}: ${value}. Zmień kolor`}
              onClick={() => setEditingField(field)}
            >
              <span>{field.label}</span>
              <span className={styles.colorValue}>
                <span className={styles.colorSwatch} style={{ backgroundColor: value }} aria-hidden="true" />
                {value}
              </span>
            </button>
          );
        })}
      </div>
      <ContrastSummary colors={colors} buttonContrast={buttonContrast} />
      {isPaletteOpen && (
        <PaletteModal selected={selectedPalette?.key} onClose={() => setPaletteOpen(false)} onSelect={onSelectPalette} />
      )}
      {editingField && (
        <ColorModal
          label={editingField.label}
          suggestions={[colorPalettes.classic, colorPalettes.forest, colorPalettes.graphite].map(
            (palette) => palette[editingField.key],
          )}
          value={colors[editingField.key]}
          onClose={() => setEditingField(null)}
          onApply={(value) => onUpdateColor(editingField.key, value)}
        />
      )}
    </aside>
  );
}

export default ColorSettings;
