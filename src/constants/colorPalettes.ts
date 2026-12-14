import type { ColorPalette } from "../types/colorPalette";

export const colorPalettes = {
  classic: { accent: "#C62D1F", background: "#F7F6F3", card: "#FFFFFF", text: "#1A1B22", border: "#C9C6BF" },
  forest: { accent: "#1B6B3D", background: "#F7F6F3", card: "#FFFFFF", text: "#1A1B22", border: "#C9C6BF" },
  graphite: { accent: "#1A1B22", background: "#F7F6F3", card: "#FFFFFF", text: "#1A1B22", border: "#C9C6BF" },
  ocean: { accent: "#176B8F", background: "#EDF5F9", card: "#FFFFFF", text: "#16384A", border: "#A8C3CF" },
  lavender: { accent: "#6E48A6", background: "#F4F0FA", card: "#FFFFFF", text: "#312342", border: "#C6B7DC" },
  raspberry: { accent: "#A72F5A", background: "#FBEFF3", card: "#FFFFFF", text: "#422330", border: "#DAB7C5" },
  honey: { accent: "#8A5B0A", background: "#FBF5E8", card: "#FFFEFA", text: "#3F3017", border: "#D5C39B" },
  terracotta: { accent: "#9E492E", background: "#FAF1EB", card: "#FFFEFC", text: "#412A20", border: "#D6BAA9" },
  mint: { accent: "#197365", background: "#EEF8F4", card: "#FFFFFF", text: "#183E36", border: "#A9CFC4" },
} satisfies Record<string, ColorPalette>;

export const paletteNames: Record<keyof typeof colorPalettes, string> = {
  classic: "Klasyka", forest: "Las", graphite: "Grafit", ocean: "Ocean", lavender: "Lawenda",
  raspberry: "Malina", honey: "Miód", terracotta: "Terakota", mint: "Mięta",
};

export const paletteEntries = Object.entries(colorPalettes).map(([key, colors]) => ({
  key: key as keyof typeof colorPalettes,
  name: paletteNames[key as keyof typeof colorPalettes],
  colors,
}));
