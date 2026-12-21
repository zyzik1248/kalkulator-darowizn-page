import { useCallback, useLayoutEffect, useRef } from "react";
import type { CustomFontUpload } from "../constants/typography";

// History retains the upload object, so undo can reuse faces already loaded for it.
export function useEditorFontFaces(upload?: CustomFontUpload) {
  const cache = useRef(new WeakMap<CustomFontUpload, FontFace[]>());
  const rememberFaces = useCallback((font: CustomFontUpload, faces: FontFace[]) => {
    cache.current.set(font, faces);
  }, []);

  useLayoutEffect(() => {
    const faces = upload && cache.current.get(upload);
    faces?.forEach(face => document.fonts.add(face));
    return () => { faces?.forEach(face => document.fonts.delete(face)); };
  }, [upload]);
  return rememberFaces;
}
