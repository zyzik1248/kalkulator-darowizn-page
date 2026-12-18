const polishCharacters = "ąćęłńóśźżĄĆĘŁŃÓŚŹŻ";
const fallbackFonts = ["serif", "sans-serif", "monospace"];

function glyphMetrics(context: CanvasRenderingContext2D, font: string, character: string) {
  context.font = `48px ${font}`;
  const { width, actualBoundingBoxLeft, actualBoundingBoxRight, actualBoundingBoxAscent, actualBoundingBoxDescent } =
    context.measureText(character);
  return [width, actualBoundingBoxLeft, actualBoundingBoxRight, actualBoundingBoxAscent, actualBoundingBoxDescent];
}

export function missingPolishCharacters(face: FontFace) {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) throw new Error("Nie można sprawdzić znaków fontu");

  const family = face.family;
  const probeFamily = `${family}-coverage-check`;
  // Test each face in isolation so that another weight cannot supply its missing glyphs.
  face.family = probeFamily;
  try {
    document.fonts.add(face);
    return Array.from(polishCharacters).filter((character) => !fallbackFonts.some((fallback) => {
      const base = glyphMetrics(context, fallback, character);
      const probe = glyphMetrics(context, `"${probeFamily}", ${fallback}`, character);
      return probe.some((value, index) => value !== base[index]);
    }));
  } finally {
    document.fonts.delete(face);
    face.family = family;
  }
}
