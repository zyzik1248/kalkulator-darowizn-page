import type { CalculatorColorProperties, CalculatorPreviewProps } from "../types/colorPalette";

function CalculatorPreview({ colors }: CalculatorPreviewProps) {
  const calculatorColors: CalculatorColorProperties = {
    "--dc-color-accent": colors.accent,
    "--dc-color-background": colors.background,
    "--dc-color-card": colors.card,
    "--dc-color-text": colors.text,
    "--dc-color-border": colors.border,
  };

  return <donation-calculator style={calculatorColors} />;
}

export default CalculatorPreview;
