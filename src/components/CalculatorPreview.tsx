import type { CalculatorColorProperties, ColorsProps } from "../types/colorPalette";

function CalculatorPreview({ colors }: ColorsProps) {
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
