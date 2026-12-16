export const maxFontFileSize = 2 * 1024 * 1024;
const woff2Signature = 0x774f4632;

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
