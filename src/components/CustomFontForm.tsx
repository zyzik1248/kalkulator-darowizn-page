import { useId, useRef, useState } from "react";
import { loadCustomFontFaces, maxFontFileSize } from "../utils/customFont";
import type { CustomFontUpload } from "../constants/typography";
import styles from "./TypographySettings.module.css";

type Props = {
  onApply: (upload: CustomFontUpload, faces: FontFace[]) => void;
  onCancel: () => void;
};

function focusNameField(element: HTMLInputElement | null) {
  element?.focus();
}

function CustomFontForm({ onApply, onCancel }: Props) {
  const id = useId();
  const fileInput = useRef<HTMLInputElement>(null);
  const request = useRef(0);
  const [name, setName] = useState("");
  const [loadedFiles, setLoadedFiles] = useState<{ file: File; face: FontFace }[]>([]);
  const [hasPermission, setPermission] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function selectFiles(files: File[]) {
    if (!files.length) return;
    const selection = ++request.current;
    setLoadedFiles([]);
    setLoading(false);

    if (files.length > 2 || files.some((file) => !/\.woff2$/i.test(file.name))) {
      setError("Wybierz jeden lub dwa pliki WOFF2.");
      return;
    }

    const oversizedFile = files.find((file) => file.size > maxFontFileSize);
    if (oversizedFile) {
      setError(`Plik „${oversizedFile.name}” przekracza limit 2 MB.`);
      return;
    }

    setError("");
    setLoading(true);
    const family = `dc-custom-${id.replace(/[^\w-]/g, "")}-${selection}`;
    try {
      const faces = await loadCustomFontFaces(files, family);
      if (request.current !== selection) return;
      setLoadedFiles(files.map((file, index) => ({ file, face: faces[index] })));
      setName((current) => current || files[0].name.replace(/\.woff2$/i, "").slice(0, 80));
    } catch {
      if (request.current === selection) setError("Nie udało się odczytać fontu. Wybierz poprawny plik WOFF2.");
    } finally {
      if (request.current === selection) setLoading(false);
    }
  }

  const canApply = loadedFiles.length > 0 && name.trim() && hasPermission;

  return (
    <form className={styles.uploadForm} onSubmit={(event) => {
      event.preventDefault();
      if (!canApply) return;
      onApply({
        font: { family: loadedFiles[0].face.family, name: name.trim() },
        files: loadedFiles.map(({ file }) => file),
      }, loadedFiles.map(({ face }) => face));
    }}>
      <p className={styles.uploadIntro}>Dopasuj kalkulator do fontu swojej fundacji.</p>
      <label className={styles.uploadName}>
        Nazwa kroju
        <input ref={focusNameField} className={styles.name}
          value={name} onChange={(event) => setName(event.target.value)} placeholder="Nazwa fontu"
          maxLength={80} required />
      </label>
      <div className={styles.dropZone}
        onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = "copy"; }}
        onDrop={(event) => { event.preventDefault(); void selectFiles(Array.from(event.dataTransfer.files)); }}
      >
        <strong>Przeciągnij pliki tutaj</strong>
        <p id={`${id}-hint`}>
          WOFF2 · do 2 MB na plik. Wybierz jeden font lub dwa pliki w kolejności Regular (400), SemiBold (600).
        </p>
        <input ref={fileInput} type="file" accept=".woff2,font/woff2" multiple hidden
          onChange={(event) => {
            const files = Array.from(event.currentTarget.files ?? []);
            event.currentTarget.value = "";
            void selectFiles(files);
          }} />
        <button className={styles.secondaryButton} type="button" aria-describedby={`${id}-hint`}
          onClick={() => fileInput.current?.click()}>Wybierz pliki</button>
        <div role="status">
          {isLoading && "Wczytywanie fontu…"}
          {loadedFiles.length > 0 && (
            <ul className={styles.fileList}>
              {loadedFiles.map(({ file }, index) => (
                <li key={index}>{loadedFiles.length > 1 && (index === 0 ? "Regular · " : "SemiBold · ")}{file.name}</li>
              ))}
            </ul>
          )}
        </div>
        {loadedFiles.length === 2 && (
          <button className={styles.secondaryButton} type="button"
            onClick={() => setLoadedFiles(([regular, semibold]) => [semibold, regular])}>
            Zamień odmiany miejscami
          </button>
        )}
        <div role="alert" className={styles.uploadError}>{error}</div>
      </div>
      <label className={styles.permission}>
        <input type="checkbox" role="switch" checked={hasPermission}
          onChange={(event) => setPermission(event.target.checked)} />
        Mam prawo używać fontu na stronie i w osadzonym kalkulatorze.
      </label>
      <div className={styles.uploadActions}>
        <button className={styles.secondaryButton} type="button" onClick={onCancel}>Anuluj</button>
        <button className={styles.applyButton} type="submit" disabled={!canApply}>Dodaj i zastosuj</button>
      </div>
    </form>
  );
}

export default CustomFontForm;
