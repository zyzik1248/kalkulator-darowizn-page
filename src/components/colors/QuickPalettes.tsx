import { colorFields } from "../../constants/colorFields";
import { paletteEntries } from "../../constants/colorPalettes";
import type { QuickPalettesProps } from "../../types/colorPalette";
import styles from "../ColorSettings.module.css";

const quickPaletteEntries = paletteEntries.slice(0, 3);

export default function QuickPalettes({ colors, onSelectPalette }: QuickPalettesProps) {
  const selectedPalette = quickPaletteEntries.find(({ colors: palette }) =>
    colorFields.every(({ key }) => palette[key].toUpperCase() === colors[key].toUpperCase()),
  );

  return (
    <div className={styles.quickPalettes}>
      {quickPaletteEntries.map(({ key, name, colors: palette }) => {
        const isSelected = selectedPalette?.key === key;

        return (
          <button
            type="button"
            className={isSelected ? `${styles.quickPalette} ${styles.selected}` : styles.quickPalette}
            key={key}
            aria-pressed={isSelected}
            onClick={() => onSelectPalette(palette)}
          >
            <span className={styles.quickSwatches} aria-hidden="true">
              <i style={{ backgroundColor: palette.accent }} />
              <i style={{ backgroundColor: palette.background }} />
              <i style={{ backgroundColor: palette.text }} />
            </span>
            <span>{name}</span>
          </button>
        );
      })}
    </div>
  );
}

