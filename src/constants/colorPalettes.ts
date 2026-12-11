import type { ColorPalette } from "../types/colorPalette";

export const colorPalettes = {
  classic: {
    accent: "#C62D1F",
    background: "#F7F6F3",
    card: "#FFFFFF",
    text: "#1A1B22",
    border: "#C9C6BF",
  },
  forest: {
    accent: "#196B45",
    background: "#F3F7F4",
    card: "#FFFFFF",
    text: "#1A1B22",
    border: "#CBD9CF",
  },
} satisfies Record<string, ColorPalette>;
