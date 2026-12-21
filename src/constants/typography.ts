export const presetFonts = [
  "Schibsted Grotesk",
  "Inter",
  "Lato",
  "Montserrat",
  "Open Sans",
  "Source Sans 3",
  "Nunito Sans",
  "Raleway",
  "Merriweather",
] as const;

export type CustomFont = { name: string; family: string };

export type CustomFontUpload = { font: CustomFont; files: File[] };

export type Typography = {
  font: (typeof presetFonts)[number] | CustomFont;
  textSize: number;
  headingSize: number;
  foundationName: string;
};

export const foundationNamePlaceholder = "Nazwa Twojej fundacji";

export const defaultTypography: Typography = {
  font: "Schibsted Grotesk",
  textSize: 15,
  headingSize: 26,
  foundationName: "",
};

const fontParams = new URLSearchParams({ display: "swap" });
for (const font of presetFonts.slice(1)) {
  fontParams.append("family", `${font}:wght@${font === "Lato" ? "400;700" : "400..700"}`);
}

export const presetFontsUrl = `https://fonts.googleapis.com/css2?${fontParams}`;

export function fontFamily(font: Typography["font"]) {
  const family = typeof font === "string" ? font : font.family;
  return `"${family}", ${font === "Merriweather" ? "Georgia, serif" : '"Schibsted Grotesk", sans-serif'}`;
}
