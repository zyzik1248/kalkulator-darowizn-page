import { useId, useState } from "react";
import { fontFamily, presetFonts, presetFontsUrl } from "../../../../constants/typography";
import { fontVariantsLabel } from "../../../../utils/customFont";
import Modal from "../../../ui/Modal";
import CustomFontForm from "./CustomFontForm";
import RemoveFontModal from "./RemoveFontModal";
import type { CustomFontUpload, Typography } from "../../../../constants/typography";
import panelStyles from "../../shared/Settings.module.css";
import modalStyles from "./FontModal.module.css";
import styles from "./FontPicker.module.css";

export type CustomFontProps = {
  customFont?: CustomFontUpload;
  onApplyCustomFont: (upload: CustomFontUpload, faces: FontFace[]) => void;
  onRemoveCustomFont: () => void;
};

type Props = CustomFontProps & {
  font: Typography["font"];
  onSelect: (font: Typography["font"]) => void;
};

type FontModal = "presets" | "upload" | "replace" | "remove";

function FontPicker({ font, onSelect, customFont, onApplyCustomFont, onRemoveCustomFont }: Props) {
  const id = useId();
  const [modal, setModal] = useState<FontModal | null>(null);
  const isCustomActive = typeof font !== "string" && font.family === customFont?.font.family;
  const replacement = modal === "replace" && customFont ? { ...customFont, isActive: isCustomActive } : undefined;

  function close() {
    setModal(null);
  }

  function selectFont(selected: Typography["font"]) {
    onSelect(selected);
    close();
  }

  function applyCustomFont(upload: CustomFontUpload, faces: FontFace[]) {
    onApplyCustomFont(upload, faces);
    close();
  }

  function removeCustomFont() {
    onRemoveCustomFont();
    close();
  }

  return (
    <>
      <link rel="stylesheet" href={presetFontsUrl} />
      <p className={panelStyles.label} id={`${id}-label`}>Krój pisma</p>
      <button
        className={`${panelStyles.control} ${styles.fontTrigger}`}
        type="button"
        aria-haspopup="dialog"
        aria-labelledby={`${id}-label ${id}-value`}
        onClick={() => setModal("presets")}
      >
        <span id={`${id}-value`}>{typeof font === "string" ? font : font.name}</span>
      </button>
      {modal === "presets" && (
        <Modal title="Wybierz krój pisma" onClose={close} className={styles.modal}>
          <p>Font zmieni się we wszystkich krokach kalkulatora. Panel edytora zachowa swój wygląd.</p>
          <p className={styles.fontInfo}>{presetFonts.length} bezpłatnych krojów · otwarta licencja SIL OFL 1.1 · polskie znaki</p>
          <div className={styles.fontGrid}>
            {presetFonts.map((preset) => (
              <button
                key={preset}
                type="button"
                aria-pressed={preset === font}
                className={styles.fontCard}
                onClick={() => selectFont(preset)}
              >
                <strong>{preset}</strong>
                <span style={{ fontFamily: fontFamily(preset) }}>Pomagam. 500 zł</span>
                <small>SIL OFL 1.1</small>
              </button>
            ))}
          </div>
          {customFont ? (
            <div className={styles.customFontCard}>
              <strong>{customFont.font.name} · Twój font{isCustomActive && " · aktywny"}</strong>
              <p>WOFF2 · {fontVariantsLabel(customFont.files.length)}</p>
              <div className={modalStyles.actions}>
                {!isCustomActive && (
                  <button
                    type="button"
                    className={modalStyles.secondaryButton}
                    aria-label={`Zastosuj font ${customFont.font.name}`}
                    onClick={() => selectFont(customFont.font)}
                  >
                    Zastosuj
                  </button>
                )}
                <button type="button" className={modalStyles.secondaryButton} onClick={() => setModal("replace")}>
                  Zastąp pliki
                </button>
                <button type="button" className={modalStyles.secondaryButton} onClick={() => setModal("remove")}>
                  Usuń font
                </button>
              </div>
            </div>
          ) : (
            <div className={styles.uploadPrompt}>
              <div>
                <strong>Używasz innego fontu na swojej stronie?</strong>
                <p className={modalStyles.hint}>Dodaj własny plik WOFF2 i dopasuj kalkulator do marki.</p>
              </div>
              <button type="button" className={modalStyles.secondaryButton} onClick={() => setModal("upload")}>
                Dodaj własny font
              </button>
            </div>
          )}
        </Modal>
      )}
      {(modal === "upload" || replacement) && (
        <CustomFontForm replacement={replacement} onCancel={close} onApply={applyCustomFont} />
      )}
      {modal === "remove" && <RemoveFontModal onCancel={close} onConfirm={removeCustomFont} />}
    </>
  );
}

export default FontPicker;
