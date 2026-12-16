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

export type Typography = {
  font: (typeof presetFonts)[number];
  textSize: number;
  headingSize: number;
  foundationName: string;
};

export const defaultTypography: Typography = {
  font: "Schibsted Grotesk",
  textSize: 15,
  headingSize: 26,
  foundationName: "Fundacja Dobra Wola",
};

const fontParams = new URLSearchParams({ display: "swap" });
for (const font of presetFonts.slice(1)) {
  fontParams.append("family", `${font}:wght@${font === "Lato" ? "400;700" : "400..700"}`);
}

export const presetFontsUrl = `https://fonts.googleapis.com/css2?${fontParams}`;

export function fontFamily(font: Typography["font"]) {
  return `"${font}", ${font === "Merriweather" ? "Georgia, serif" : '"Schibsted Grotesk", sans-serif'}`;
}
