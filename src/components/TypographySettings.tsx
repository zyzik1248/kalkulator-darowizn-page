import { useEffect, useId, useRef, useState } from "react";
import { fontFamily, presetFonts, presetFontsUrl } from "../constants/typography";
import CustomFontForm from "./CustomFontForm";
import Modal from "./Modal";
import PixelInput from "./PixelInput";
import type { CustomFont, Typography } from "../constants/typography";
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
  const [fontModal, setFontModal] = useState<"presets" | "upload" | null>(null);
  const [customFont, setCustomFont] = useState<CustomFont | null>(null);
  const customFaces = useRef<FontFace[]>([]);
  const [sizeDrafts, setSizeDrafts] = useState({
    textSize: String(typography.textSize),
    headingSize: String(typography.headingSize),
  });
  const id = useId();
  const font = typography.font;

  useEffect(() => () => {
    customFaces.current.forEach((face) => document.fonts.delete(face));
  }, []);

  function selectFont(font: Typography["font"]) {
    onChange({ ...typography, font });
    setFontModal(null);
  }

  function applyCustomFont(font: CustomFont, faces: FontFace[]) {
    if (faces.length === 2) {
      faces[0].weight = "400";
      faces[1].weight = "600";
    }
    faces.forEach((face) => document.fonts.add(face));
    customFaces.current.forEach((face) => document.fonts.delete(face));
    customFaces.current = faces;
    setCustomFont(font);
    selectFont(font);
  }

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
        onClick={() => setFontModal("presets")}
      >
        <span id={`${id}-font-value`}>{typeof font === "string" ? font : font.name}</span>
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
                <PixelInput
                  id={fieldId}
                  draft={draft}
                  appliedValue={typography[key]}
                  min={min}
                  max={max}
                  aria-invalid={!isValid}
                  aria-describedby={`${fieldId}-error`}
                  onDraftChange={(input) => {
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
      {fontModal && (
        <Modal title={fontModal === "upload" ? "Dodaj własny font" : "Wybierz krój pisma"}
          onClose={() => setFontModal(null)} className={fontModal === "upload" ? styles.uploadModal : styles.modal}>
          {fontModal === "upload" ? (
            <CustomFontForm onCancel={() => setFontModal(null)} onApply={applyCustomFont} />
          ) : (
            <>
              <p>Font zmieni się we wszystkich krokach kalkulatora. Panel edytora zachowa swój wygląd.</p>
              <p className={styles.fontInfo}>9 bezpłatnych krojów · otwarta licencja SIL OFL 1.1 · polskie znaki</p>
              <div className={styles.fontGrid}>
                {presetFonts.map((font) => (
                  <button
                    key={font}
                    type="button"
                    aria-pressed={font === typography.font}
                    className={styles.fontCard}
                    onClick={() => selectFont(font)}
                  >
                    <strong>{font}</strong>
                    <span style={{ fontFamily: fontFamily(font) }}>Pomagam. 500 zł</span>
                    <small>SIL OFL 1.1</small>
                  </button>
                ))}
              </div>
              {customFont && (
                <button type="button" className={`${styles.fontCard} ${styles.customFontCard}`}
                  aria-pressed={typeof font !== "string" && font.family === customFont.family}
                  onClick={() => selectFont(customFont)}>
                  <strong>{customFont.name}</strong>
                  <span style={{ fontFamily: fontFamily(customFont) }}>Pomagam. 500 zł</span>
                  <small>Własny font</small>
              </button>
          )}
          <div className={styles.uploadPrompt}>
            <div>
              <strong>Używasz innego fontu na swojej stronie?</strong>
              <p>Dodaj własny plik WOFF2 i dopasuj kalkulator do marki.</p>
            </div>
            <button type="button" className={styles.secondaryButton}
              onClick={() => setFontModal("upload")}>Dodaj własny font</button>
          </div>
          </>
          )}
        </Modal>
      )}
    </details>
  );
}

export default TypographySettings;
