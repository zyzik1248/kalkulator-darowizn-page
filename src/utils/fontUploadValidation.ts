import { loadCustomFontFace, maxFontFileSizeMB } from "./customFont";
import { missingPolishCharacters } from "./polishFontCoverage";

type FileError = {
  kind: "format" | "size" | "unreadable";
  fileName: string;
};

export type FontUploadError = FileError
  | { kind: "characters"; fileName: string; missing: string[] }
  | { kind: "count" };

export type LoadedFontFile = { file: File; face: FontFace };

export function validateFontFiles(files: File[]): FontUploadError | null {
  if (files.length > 2) return { kind: "count" };

  for (const file of files) {
    if (!/\.woff2$/i.test(file.name)) return { kind: "format", fileName: file.name };
    if (file.size > maxFontFileSizeMB * 1024 * 1024) return { kind: "size", fileName: file.name };
  }

  return null;
}

export async function inspectFontFiles(
  files: File[],
  family: string,
): Promise<{ loadedFiles: LoadedFontFile[] } | { error: FontUploadError }> {
  const loadedFiles: LoadedFontFile[] = [];

  for (const [index, file] of files.entries()) {
    let face: FontFace;
    try {
      face = await loadCustomFontFace(file, family, files.length, index);
    } catch {
      return { error: { kind: "format", fileName: file.name } };
    }

    let missing: string[];
    try {
      missing = missingPolishCharacters(face);
    } catch {
      return { error: { kind: "unreadable", fileName: file.name } };
    }
    if (missing.length) {
      return { error: { kind: "characters", fileName: file.name, missing } };
    }
    loadedFiles.push({ file, face });
  }

  return { loadedFiles };
}
