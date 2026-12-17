import { useId, useRef, useState } from "react";
import { inspectFontFiles, validateFontFiles } from "../utils/fontUploadValidation";
import type { FontUploadError, LoadedFontFile } from "../utils/fontUploadValidation";

function useCustomFontFiles(onLoaded: (firstFile: File) => void) {
  const id = useId();
  const request = useRef(0);
  const [loadedFiles, setLoadedFiles] = useState<LoadedFontFile[]>([]);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [error, setError] = useState<FontUploadError | null>(null);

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
      const result = await inspectFontFiles(files, family);
      if (request.current !== selection) return;
      if ("error" in result) {
        setError(result.error);
        return;
      }
      setLoadedFiles(result.loadedFiles);
      onLoaded(files[0]);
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
