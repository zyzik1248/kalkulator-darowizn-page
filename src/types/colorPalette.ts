import type { CSSProperties } from "react";

export type ColorPalette = {
  accent: string;
  background: string;
  card: string;
  text: string;
  border: string;
};

export type ColorField = {
  key: keyof ColorPalette;
  label: string;
};

export type CalculatorColorProperties = CSSProperties & {
  "--dc-color-accent": string;
  "--dc-color-background": string;
  "--dc-color-card": string;
  "--dc-color-text": string;
  "--dc-color-border": string;
};

export type ColorSettingsProps = {
  colors: ColorPalette;
  onSelectPalette: (palette: ColorPalette) => void;
  onUpdateColor: (key: keyof ColorPalette, value: string) => void;
};

export type CalculatorPreviewProps = {
  colors: ColorPalette;
};
