import { colorPalettes } from "./colorPalettes";
import { defaultTypography } from "./typography";
import { compactWidgetBreakpoint } from "./widgetSizes";
import type { CustomFontUpload, Typography } from "./typography";
import type { WidgetSize } from "./widgetSizes";
import type { ButtonAppearance } from "../types/buttonAppearance";
import type { ColorPalette } from "../types/colorPalette";

export type PreviewDevice = "desktop" | "phone";

export type CardAppearance = {
  radius: number;
  padding: number;
  shadow: boolean;
  border: boolean;
};

export type EditorDraft = {
  colors: ColorPalette;
  typography: Typography;
  customFont?: CustomFontUpload;
  widgetSize: WidgetSize;
  customWidth: number;
  buttonVariant: ButtonAppearance["variant"];
  buttonStyles: Record<ButtonAppearance["variant"], ButtonAppearance>;
  fieldRadius: number;
  card: CardAppearance;
  previewDevice: PreviewDevice;
};

export const defaultEditorDraft: EditorDraft = {
  colors: colorPalettes.classic,
  typography: defaultTypography,
  widgetSize: "full",
  customWidth: compactWidgetBreakpoint,
  buttonVariant: "filled",
  buttonStyles: {
    filled: { variant: "filled", radius: 16 },
    outline: { variant: "outline", radius: 16, outlineWidth: 2 },
  },
  fieldRadius: 14,
  card: { radius: 28, padding: 36, shadow: false, border: true },
  previewDevice: "desktop",
};
