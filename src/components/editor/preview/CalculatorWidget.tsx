import { getWidgetConfig, type WidgetSettings } from "../../../utils/getWidgetConfig";
import type { DonationPeriod } from "../../../types/donationAmounts";
import type { PreviewState } from "./previewSteps";

export type WidgetProps = WidgetSettings & {
  previewPeriod?: DonationPeriod;
  onPeriodChange: (period: DonationPeriod) => void;
};

type Props = WidgetProps & {
  previewStep: PreviewState["step"];
  onPreviewChange: (state: PreviewState) => void;
};

function CalculatorWidget({ previewPeriod, onPeriodChange, previewStep, onPreviewChange, ...settings }: Props) {
  const { style, attributes } = getWidgetConfig(settings);
  return (
    <donation-calculator
      style={style}
      {...attributes}
      data-preview-mode="true"
      data-preview-step={previewStep}
      ondonation-preview-change={(event: CustomEvent<PreviewState>) => onPreviewChange(event.detail)}
      data-preview-period={previewPeriod}
      ondonation-period-change={(event: CustomEvent<DonationPeriod>) => onPeriodChange(event.detail)}
    />
  );
}

export default CalculatorWidget;
