import { useId, useState } from "react";
import { fontFamily, presetFonts, presetFontsUrl } from "../constants/typography";
import Modal from "./Modal";
import type { Typography } from "../constants/typography";
import styles from "./TypographySettings.module.css";
import panelStyles from "./WidgetSizeSettings.module.css";

type Props = {
  typography: Typography;
  onChange: (typography: Typography) => void;
};

const sizeFields = [
  { key: "textSize", label: "Tekst", min: 12, max: 24 },
  { key: "headingSize", label: "Nagłówek", min: 16, max: 48 },
] as const;

function TypographySettings({ typography, onChange }: Props) {
  const [isFontModalOpen, setFontModalOpen] = useState(false);
  const [sizeDrafts, setSizeDrafts] = useState({
    textSize: String(typography.textSize),
    headingSize: String(typography.headingSize),
  });
  const id = useId();

  return (
    <details className={`${panelStyles.section} ${styles.section}`} open>
      <summary>Typografia</summary>
      <link rel="stylesheet" href={presetFontsUrl} />
      <p className={panelStyles.widthLabel} id={`${id}-font-label`}>Krój pisma</p>
      <button
        className={styles.fontTrigger}
        type="button"
        aria-haspopup="dialog"
        aria-labelledby={`${id}-font-label ${id}-font-value`}
        onClick={() => setFontModalOpen(true)}
      >
        <span id={`${id}-font-value`}>{typography.font}</span>
      </button>
      <div className={styles.sizes}>
        {sizeFields.map(({ key, label, min, max }) => {
          const draft = sizeDrafts[key];
          const value = Number(draft);
          const isValid = Number.isInteger(value) && value >= min && value <= max;
          const fieldId = `${id}-${key}`;

          return (
            <div key={key}>
              <label className={panelStyles.widthLabel} htmlFor={fieldId}>{label}</label>
              <div className={panelStyles.widthField}>
                <input
                  id={fieldId}
                  type="text"
                  inputMode="numeric"
                  value={draft}
                  aria-invalid={!isValid}
                  aria-describedby={`${fieldId}-error`}
                  onChange={(event) => {
                    const input = event.target.value;
                    const size = Number(input);
                    setSizeDrafts((previous) => ({ ...previous, [key]: input }));
                    if (Number.isInteger(size) && size >= min && size <= max) {
                      onChange({ ...typography, [key]: size });
                    }
                  }}
                />
                <span aria-hidden="true">px</span>
              </div>
              <p id={`${fieldId}-error`} className={panelStyles.error} aria-live="polite">
                {!isValid && `Wpisz ${min}–${max} px.`}
              </p>
            </div>
          );
        })}
      </div>
      <label className={panelStyles.widthLabel} htmlFor={`${id}-name`}>Nazwa fundacji</label>
      <input
        className={styles.name}
        id={`${id}-name`}
        value={typography.foundationName}
        maxLength={80}
        onChange={(event) => onChange({ ...typography, foundationName: event.target.value })}
      />
      {isFontModalOpen && (
        <Modal title="Wybierz krój pisma" onClose={() => setFontModalOpen(false)} className={styles.modal}>
          <p>Font zmieni się we wszystkich krokach kalkulatora. Panel edytora zachowa swój wygląd.</p>
          <p className={styles.fontInfo}>9 bezpłatnych krojów · otwarta licencja SIL OFL 1.1 · polskie znaki</p>
          <div className={styles.fontGrid}>
            {presetFonts.map((font) => (
              <button
                key={font}
                type="button"
                aria-pressed={font === typography.font}
                className={styles.fontCard}
                onClick={() => {
                  onChange({ ...typography, font });
                  setFontModalOpen(false);
                }}
              >
                <strong>{font}</strong>
                <span style={{ fontFamily: fontFamily(font) }}>Pomagam. 500 zł</span>
                <small>SIL OFL 1.1</small>
              </button>
            ))}
          </div>
        </Modal>
      )}
    </details>
  );
}

export default TypographySettings;
