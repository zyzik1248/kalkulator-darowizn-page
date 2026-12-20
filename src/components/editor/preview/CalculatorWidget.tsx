import { fontFamily } from "../../../constants/typography";
import type { CardAppearance, HeaderText } from "../../../constants/editorDraft";
import type { AmountListDraft, CustomAmountDraft, DonationAmounts, DonationPeriod } from "../../../types/donationAmounts";
import type { Typography } from "../../../constants/typography";
import type { ButtonAppearance } from "../../../types/buttonAppearance";
import type { CalculatorStyles } from "../../../types/calculatorStyles";
import type { ColorsProps } from "../../../types/colorPalette";
import type { PreviewState } from "./previewSteps";

export type WidgetProps = ColorsProps & {
  amounts: DonationAmounts;
  customAmounts: Record<DonationPeriod, CustomAmountDraft>;
  previewPeriod?: DonationPeriod;
  onPeriodChange: (period: DonationPeriod) => void;
  header: HeaderText;
  card: CardAppearance;
  fieldRadius: number;
  buttons: ButtonAppearance;
  typography: Typography;
};

type Props = WidgetProps & {
  previewStep: PreviewState["step"];
  onPreviewChange: (state: PreviewState) => void;
};

function encodeList({ options, selectedId }: AmountListDraft, custom: CustomAmountDraft) {
  return {
    custom: { enabled: custom.enabled, minimum: Number(custom.minimum) },
    options: options.map(({ value }) => /^\d+$/.test(value) ? Number(value) : null),
    selected: Number(options.find(({ id }) => id === selectedId)?.value),
  };
}

function CalculatorWidget({
  colors, buttons, fieldRadius, card, header, typography, amounts, customAmounts, previewPeriod, onPeriodChange,
  previewStep, onPreviewChange,
}: Props) {
  const calculatorStyles: CalculatorStyles = {
    "--dc-color-accent": colors.accent,
    "--dc-color-background": colors.background,
    "--dc-color-card": colors.card,
    "--dc-color-text": colors.text,
    "--dc-color-border": colors.border,
    "--dc-button-fill": buttons.fill,
    "--dc-button-text": buttons.text,
    "--dc-button-radius": `${buttons.radius}px`,
    "--dc-field-radius": `${fieldRadius}px`,
    "--dc-card-radius": `${card.radius}px`,
    "--dc-card-padding": `${card.padding}px`,
    "--dc-card-shadow": card.shadow ? "0 6px 18px rgb(26 27 34 / 14%)" : "none",
    "--dc-card-border-width": card.border ? "1px" : "0px",
    "--dc-button-outline-width": buttons.outlineWidth === undefined ? undefined : `${buttons.outlineWidth}px`,
    "--dc-font-family": fontFamily(typography.font),
    "--dc-text-size": `${typography.textSize}px`,
    "--dc-heading-size": `${typography.headingSize}px`,
  };

  return (
    <donation-calculator
      style={calculatorStyles}
      data-amounts={JSON.stringify({
        once: encodeList(amounts.once, customAmounts.once),
        monthly: encodeList(amounts.monthly, customAmounts.monthly),
      })}
      data-preview-mode="true"
      data-preview-step={previewStep}
      ondonation-preview-change={(event: CustomEvent<PreviewState>) => onPreviewChange(event.detail)}
      data-preview-period={previewPeriod}
      ondonation-period-change={(event: CustomEvent<DonationPeriod>) => onPeriodChange(event.detail)}
      data-header-title={header.title}
      data-header-description={header.description}
      data-button-variant={buttons.variant}
      data-foundation-name={typography.foundationName.trim()}
    />
  );
}

export default CalculatorWidget;
