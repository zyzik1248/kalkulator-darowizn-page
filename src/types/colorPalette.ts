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

export type QuickPalettesProps = {
  selected?: string;
  onSelectPalette: (palette: ColorPalette) => void;
};

export type ColorsProps = {
  colors: ColorPalette;
};

export type PaletteModalProps = {
  selected?: string;
  onClose: () => void;
  onSelect: (palette: ColorPalette) => void;
};

export type ColorModalProps = {
  field: ColorField;
  value: string;
  onClose: () => void;
  onApply: (value: string) => void;
};
