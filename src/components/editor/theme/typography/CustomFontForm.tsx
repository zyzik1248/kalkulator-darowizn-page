import { useEffect, useId, useRef, useState } from "react";
import useCustomFontFiles from "../../../../hooks/useCustomFontFiles";
import { fontVariantsLabel } from "../../../../utils/customFont";
import Modal from "../../../ui/Modal";
import FontDropZone from "./FontDropZone";
import FontFileList from "./FontFileList";
import { fontUploadMessage } from "./fontUploadMessage";
import FontUploadAlert from "./FontUploadAlert";
import type { CustomFontUpload } from "../../../../constants/typography";
import panelStyles from "../../shared/Settings.module.css";
import modalStyles from "./FontModal.module.css";
import styles from "./CustomFontForm.module.css";

type Props = {
  onApply: (upload: CustomFontUpload, faces: FontFace[]) => void;
  onCancel: () => void;
  replacement?: CustomFontUpload & { isActive: boolean };
};

function CustomFontForm({ onApply, onCancel, replacement }: Props) {
  const nameInput = useRef<HTMLInputElement>(null);
  const chooseFiles = useRef<HTMLButtonElement>(null);
  const stageMessage = useRef<HTMLDivElement>(null);
  const alertId = useId();
  const [name, setName] = useState(replacement?.font.name ?? "");
  const [hasPermission, setPermission] = useState(false);
  const { loadedFiles, pendingFiles, isLoading, error, selectFiles, cancelLoading } =
    useCustomFontFiles((firstFile) => {
      setName((current) => current || firstFile.name.replace(/\.woff2$/i, "").slice(0, 80));
    });

  const files = loadedFiles.map(({ file }) => file);
  const alert = error ? fontUploadMessage(error) : undefined;
  const replacementReady = Boolean(replacement && files.length);
  const showStatus = isLoading || replacementReady;
  const canApply = files.length > 0 && name.trim() !== "" && (Boolean(replacement) || hasPermission);
  const initialFocus = replacement ? chooseFiles : nameInput;
  let title = replacement ? `Zastąp pliki fontu ${replacement.font.name}` : "Dodaj własny font";
  if (isLoading) title = replacement ? "Sprawdzamy nowe pliki" : "Sprawdzamy pliki fontu";
  if (replacementReady) title = "Nowe pliki są gotowe";

  useEffect(() => {
    if (showStatus) stageMessage.current?.focus();
    else if (error) chooseFiles.current?.focus();
    else initialFocus.current?.focus();
  }, [error, initialFocus, showStatus]);

  function close() {
    cancelLoading();
    onCancel();
  }

  function apply() {
    if (!canApply) return;
    const font = { family: loadedFiles[0].face.family, name: name.trim() };
    onApply({ font, files }, loadedFiles.map(({ face }) => face));
  }

  const fileList = <FontFileList files={files} />;

  return (
    <Modal title={title} onClose={close} className={modalStyles.modal} initialFocus={initialFocus}>
      <form className={modalStyles.body} onSubmit={(event) => { event.preventDefault(); apply(); }}>
        {showStatus ? (
          <>
            <p className={modalStyles.intro}>
              {isLoading ? pendingFiles.map((file) => file.name).join(" oraz ") : "Zastąpienie dotyczy fontu w wersji roboczej."}
            </p>
            <div className={styles.fontNotice} ref={stageMessage} tabIndex={-1} role="status">
              <strong>{isLoading ? "Trwa wczytywanie" : "Weryfikacja zakończona"}</strong>
              <p>
                {isLoading
                  ? "W tym czasie podgląd korzysta z dotychczasowego kroju."
                  : `${fontVariantsLabel(files.length)} · polskie znaki · poprawny format i rozmiar.`}
              </p>
            </div>
            {replacementReady && files.length === 2 && fileList}
          </>
        ) : (
          <>
            {replacement ? (
              <>
                <p className={modalStyles.intro}>Podgląd zmieni się po sprawdzeniu i zastosowaniu nowych plików.</p>
                <div className={styles.fontNotice}>
                  <strong>{replacement.isActive ? "Aktualnie używany" : "Zapisany w szkicu"}</strong>
                  <p>{replacement.font.name} · {fontVariantsLabel(replacement.files.length)}</p>
                </div>
              </>
            ) : (
              <>
                <p className={modalStyles.intro}>Dopasuj kalkulator do fontu swojej fundacji.</p>
                <label className={styles.uploadName}>
                  Nazwa kroju
                  <input ref={nameInput} className={panelStyles.control}
                    value={name} onChange={(event) => setName(event.target.value)} placeholder="Nazwa fontu"
                    maxLength={80} required />
                </label>
              </>
            )}
            <FontDropZone
              isReplacement={Boolean(replacement)}
              buttonRef={chooseFiles}
              onSelect={selectFiles}
              errorSummary={alert?.summary}
              alertId={alert ? alertId : undefined}
            >
              {fileList}
            </FontDropZone>
            <FontUploadAlert id={alertId} content={alert} />
            {!replacement && (
              <label className={styles.permission}>
                <input type="checkbox" role="switch" checked={hasPermission} disabled={Boolean(error)}
                  onChange={(event) => setPermission(event.target.checked)} />
                Mam prawo używać fontu na stronie i w osadzonym kalkulatorze.
              </label>
            )}
          </>
        )}
        {!isLoading && (
          <div className={styles.uploadActions}>
            <button className={modalStyles.secondaryButton} type="button" onClick={close}>Anuluj</button>
            {(!replacement || replacementReady) && (
              <button className={modalStyles.applyButton} type="submit" disabled={!canApply}>
                {replacement ? "Zastąp i zastosuj" : "Dodaj i zastosuj"}
              </button>
            )}
          </div>
        )}
      </form>
    </Modal>
  );
}

export default CustomFontForm;
