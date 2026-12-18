export const maxFontFileSizeMB = 2;
const woff2Signature = 0x774f4632;

export function fontVariantsLabel(fileCount: number) {
  return fileCount === 2 ? "Regular 400 i SemiBold 600" : "1 plik";
}

export async function loadCustomFontFace(file: File, family: string, fileCount: number, index: number) {
  const data = await file.arrayBuffer();
  if (data.byteLength < 4 || new DataView(data).getUint32(0) !== woff2Signature) {
    throw new Error("Nieprawidłowy nagłówek WOFF2");
  }

  const weight = fileCount === 1 ? "100 900" : index === 0 ? "400" : "600";
  return new FontFace(family, data, { weight }).load();
}

export function loadCustomFontFaces(files: File[], family: string) {
  return Promise.all(files.map((file, index) => loadCustomFontFace(file, family, files.length, index)));
}
