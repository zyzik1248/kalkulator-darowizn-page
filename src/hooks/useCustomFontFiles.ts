import { useId, useRef, useState } from "react";
import { loadCustomFontFaces, validateFontFiles } from "../utils/customFont";

type LoadedFontFile = { file: File; face: FontFace };

function useCustomFontFiles(onLoaded: (firstFile: File) => void) {
  const id = useId();
  const request = useRef(0);
  const [loadedFiles, setLoadedFiles] = useState<LoadedFontFile[]>([]);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  function cancelLoading() {
    request.current++;
    setPendingFiles([]);
  }

  async function selectFiles(files: File[]) {
    if (!files.length) return;

    // Ignore results from earlier selections, including a selection cancelled on close.
    const selection = ++request.current;
    const validationError = validateFontFiles(files);
    setError(validationError);
    setLoadedFiles([]);
    setPendingFiles(validationError ? [] : files);
    if (validationError) return;

    const family = `dc-custom-${id.replace(/[^\w-]/g, "")}-${selection}`;
    try {
      const faces = await loadCustomFontFaces(files, family);
      if (request.current !== selection) return;
      setLoadedFiles(files.map((file, index) => ({ file, face: faces[index] })));
      onLoaded(files[0]);
    } catch {
      if (request.current === selection) setError("Nie udało się odczytać fontu. Wybierz poprawny plik WOFF2.");
    } finally {
      if (request.current === selection) setPendingFiles([]);
    }
  }

  return {
    loadedFiles,
    pendingFiles,
    isLoading: pendingFiles.length > 0,
    error,
    selectFiles,
    cancelLoading,
  };
}

export default useCustomFontFiles;
