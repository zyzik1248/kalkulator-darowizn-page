import { colorPalettes } from "./colorPalettes";
import { defaultDonationAmounts } from "./donationAmounts";
import { defaultTypography } from "./typography";
import { compactWidgetBreakpoint } from "./widgetSizes";
import type { CustomFontUpload, Typography } from "./typography";
import type { WidgetSize } from "./widgetSizes";
import type { ButtonAppearance } from "../types/buttonAppearance";
import type { CustomAmountDraft, DonationAmounts, DonationPeriod } from "../types/donationAmounts";
import type { ColorPalette } from "../types/colorPalette";

export type PreviewDevice = "desktop" | "phone";

export const previewScales = {
  desktop: [50, 75, 100],
  phone: [50, 75, 100, 125, 150],
} as const;
export type PreviewScale = "fit" | (typeof previewScales)[PreviewDevice][number];

export type CardAppearance = {
  radius: number;
  padding: number;
  shadow: boolean;
  border: boolean;
};

export type Appearance = {
  widgetSize: WidgetSize;
  customWidth: number;
  buttonVariant: ButtonAppearance["variant"];
  buttonStyles: Record<ButtonAppearance["variant"], ButtonAppearance>;
  fieldRadius: number;
  card: CardAppearance;
};

export const defaultHeader = {
  title: "Ile naprawdę kosztuje Cię darowizna?",
  description: "Cztery pytania. Policzymy Twój limit odliczenia i pokażemy, ile z darowizny pokrywa niższy podatek.",
};

export type HeaderText = typeof defaultHeader;

export type EditorSettings = Appearance & {
  amounts: DonationAmounts;
  customAmounts: Record<DonationPeriod, CustomAmountDraft>;
  header: HeaderText;
  colors: ColorPalette;
  typography: Typography;
  customFont?: CustomFontUpload;
};

export type EditorDraft = EditorSettings & {
  previewDevice: PreviewDevice;
  previewScales: Record<PreviewDevice, PreviewScale>;
};

export const defaultAppearance: Appearance = {
  widgetSize: "full",
  customWidth: compactWidgetBreakpoint,
  buttonVariant: "filled",
  buttonStyles: {
    filled: { variant: "filled", radius: 16 },
    outline: { variant: "outline", radius: 16, outlineWidth: 2 },
  },
  fieldRadius: 14,
  card: { radius: 28, padding: 36, shadow: false, border: true },
};

export const defaultEditorDraft: EditorDraft = {
  ...defaultAppearance,
  amounts: defaultDonationAmounts,
  customAmounts: {
    once: { enabled: true, minimum: "10" },
    monthly: { enabled: true, minimum: "10" },
  },
  header: defaultHeader,
  colors: colorPalettes.classic,
  typography: defaultTypography,
  previewDevice: "desktop",
  previewScales: { desktop: "fit", phone: "fit" },
};

export function isDefaultAppearance(value: Appearance) {
  const defaults = defaultAppearance;
  return value.widgetSize === defaults.widgetSize
    && value.customWidth === defaults.customWidth
    && value.buttonVariant === defaults.buttonVariant
    && value.fieldRadius === defaults.fieldRadius
    && value.card.radius === defaults.card.radius
    && value.card.padding === defaults.card.padding
    && value.card.shadow === defaults.card.shadow
    && value.card.border === defaults.card.border
    && Object.values(defaults.buttonStyles).every((button) => {
      const current = value.buttonStyles[button.variant];
      return current.radius === button.radius
        && current.outlineWidth === button.outlineWidth
        && current.fill === button.fill
        && current.text === button.text;
    });
}
