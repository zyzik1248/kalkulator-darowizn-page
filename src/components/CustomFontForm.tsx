import { useId, useRef, useState } from "react";
import type { CustomFont } from "../constants/typography";
import styles from "./TypographySettings.module.css";

type Props = {
  onApply: (font: CustomFont, faces: FontFace[]) => void;
  onCancel: () => void;
};

const maxFileSize = 2 * 1024 * 1024;
const woff2Signature = 0x774f4632;

function focusNameField(element: HTMLInputElement | null) {
  element?.focus();
}

async function loadFace(file: File, family: string, weight: string) {
  const data = await file.arrayBuffer();
  if (data.byteLength < 4 || new DataView(data).getUint32(0) !== woff2Signature) {
    throw new Error("Nieprawidłowy nagłówek WOFF2");
  }
  return new FontFace(family, data, { weight }).load();
}

function CustomFontForm({ onApply, onCancel }: Props) {
  const id = useId();
  const fileInput = useRef<HTMLInputElement>(null);
  const request = useRef(0);
  const [name, setName] = useState("");
  const [faces, setFaces] = useState<FontFace[]>([]);
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [hasPermission, setPermission] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function selectFiles(files: File[]) {
    if (!files.length) return;
    const selection = ++request.current;
    setFaces([]);
    setFileNames([]);
    setLoading(false);

    if (files.length > 2 || files.some((file) => !/\.woff2$/i.test(file.name))) {
      setError("Wybierz jeden lub dwa pliki WOFF2.");
      return;
    }

    const oversizedFile = files.find((file) => file.size > maxFileSize);
    if (oversizedFile) {
      setError(`Plik „${oversizedFile.name}” przekracza limit 2 MB.`);
      return;
    }

    setError("");
    setLoading(true);
    const family = `dc-custom-${id.replace(/[^\w-]/g, "")}-${selection}`;
    const weights = files.length === 1 ? ["100 900"] : ["400", "600"];

    try {
      const loaded = await Promise.all(files.map((file, index) => loadFace(file, family, weights[index])));
      if (request.current !== selection) return;
      setFaces(loaded);
      setFileNames(files.map((file) => file.name));
      setName((current) => current || files[0].name.replace(/\.woff2$/i, "").slice(0, 80));
    } catch {
      if (request.current === selection) setError("Nie udało się odczytać fontu. Wybierz poprawny plik WOFF2.");
    } finally {
      if (request.current === selection) setLoading(false);
    }
  }

  const canApply = faces.length > 0 && name.trim() && hasPermission;

  return (
    <form className={styles.uploadForm} onSubmit={(event) => {
      event.preventDefault();
      if (!canApply) return;
      onApply({ family: faces[0].family, name: name.trim() }, faces);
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
          {fileNames.length > 0 && (
            <ul className={styles.fileList}>
              {fileNames.map((file, index) => (
                <li key={index}>{fileNames.length > 1 && (index === 0 ? "Regular · " : "SemiBold · ")}{file}</li>
              ))}
            </ul>
          )}
        </div>
        {fileNames.length === 2 && (
          <button className={styles.secondaryButton} type="button" onClick={() => {
            setFaces([faces[1], faces[0]]);
            setFileNames([fileNames[1], fileNames[0]]);
          }}>Zamień odmiany miejscami</button>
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
