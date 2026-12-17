import { paletteEntries } from "../../../../constants/colorPalettes";
import type { QuickPalettesProps } from "../../../../types/colorPalette";
import styles from "./ColorSettings.module.css";

const quickPaletteEntries = paletteEntries.slice(0, 3);

export default function QuickPalettes({ selected, onSelectPalette }: QuickPalettesProps) {
  return (
    <div className={styles.quickPalettes}>
      {quickPaletteEntries.map(({ key, name, colors: palette }) => {
        const isSelected = selected === key;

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

