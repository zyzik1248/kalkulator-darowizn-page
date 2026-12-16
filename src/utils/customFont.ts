export const maxFontFileSizeMB = 2;
const maxFontFileSize = maxFontFileSizeMB * 1024 * 1024;
const woff2Signature = 0x774f4632;

export function validateFontFiles(files: File[]) {
  if (!files.length || files.length > 2 || files.some((file) => !/\.woff2$/i.test(file.name))) {
    return "Wybierz jeden lub dwa pliki WOFF2.";
  }

  const oversizedFile = files.find((file) => file.size > maxFontFileSize);
  if (oversizedFile) {
    return `Plik „${oversizedFile.name}” przekracza limit ${maxFontFileSizeMB} MB.`;
  }

  return "";
}

export function fontVariantsLabel(fileCount: number) {
  return fileCount === 2 ? "Regular 400 i SemiBold 600" : "1 plik";
}

export function loadCustomFontFaces(files: File[], family: string) {
  const weights = files.length === 1 ? ["100 900"] : ["400", "600"];

  return Promise.all(files.map(async (file, index) => {
    const data = await file.arrayBuffer();
    if (data.byteLength < 4 || new DataView(data).getUint32(0) !== woff2Signature) {
      throw new Error("Nieprawidłowy nagłówek WOFF2");
    }

    return new FontFace(family, data, { weight: weights[index] }).load();
  }));
}
