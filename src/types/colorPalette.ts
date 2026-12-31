import type { WidgetContrast } from "../utils/widgetContrast";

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

export type ColorSettingsProps = {
  colors: ColorPalette;
  contrasts: WidgetContrast;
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
  label: string;
  suggestions: string[];
  value: string;
  onClose: () => void;
  onApply: (value: string) => void;
};
