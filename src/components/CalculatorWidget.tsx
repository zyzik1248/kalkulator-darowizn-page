import type { ButtonAppearance } from "../types/buttonAppearance";
import type { CalculatorColorProperties, ColorsProps } from "../types/colorPalette";

function CalculatorWidget({ colors, buttons }: ColorsProps & { buttons: ButtonAppearance }) {
  const calculatorColors: CalculatorColorProperties = {
    "--dc-color-accent": colors.accent,
    "--dc-color-background": colors.background,
    "--dc-color-card": colors.card,
    "--dc-color-text": colors.text,
    "--dc-color-border": colors.border,
    "--dc-button-fill": buttons.fill,
    "--dc-button-text": buttons.text,
    "--dc-button-radius": `${buttons.radius}px`,
    "--dc-button-outline-width": buttons.outlineWidth === undefined ? undefined : `${buttons.outlineWidth}px`,
  };

  return <donation-calculator style={calculatorColors} data-button-variant={buttons.variant} />;
}

export default CalculatorWidget;
