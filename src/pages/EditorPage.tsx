import { useState } from "react";
import ButtonSettings from "../components/ButtonSettings";
import CalculatorPreview from "../components/CalculatorPreview";
import ColorSettings from "../components/ColorSettings";
import TypographySettings from "../components/TypographySettings";
import WidgetSizeSettings from "../components/WidgetSizeSettings";
import { colorPalettes } from "../constants/colorPalettes";
import { defaultTypography } from "../constants/typography";
import { compactWidgetBreakpoint, getWidgetWidth } from "../constants/widgetSizes";
import type { WidgetSize } from "../constants/widgetSizes";
import type { ButtonAppearance } from "../types/buttonAppearance";
import type { ColorPalette } from "../types/colorPalette";
import styles from "./EditorPage.module.css";

function EditorPage() {
  const [colors, setColors] = useState<ColorPalette>(colorPalettes.classic);
  const [typography, setTypography] = useState(defaultTypography);
  const selectPalette = (palette: ColorPalette) => setColors({ ...palette });
  const updateColor = (key: keyof ColorPalette, value: string) => {
    setColors((previous) => ({ ...previous, [key]: value }));
  };

  const [widgetSize, setWidgetSize] = useState<WidgetSize>("full");
  const [customWidth, setCustomWidth] = useState(compactWidgetBreakpoint);
  const widgetWidth = getWidgetWidth(widgetSize, customWidth);
  const [buttonVariant, setButtonVariant] = useState<ButtonAppearance["variant"]>("filled");
  const [buttonStyles, setButtonStyles] = useState<Record<ButtonAppearance["variant"], ButtonAppearance>>({
    filled: { variant: "filled", radius: 16 },
    outline: { variant: "outline", radius: 16, outlineWidth: 2 },
  });
  const buttons = buttonStyles[buttonVariant];
  const buttonFill = buttons.fill ?? colors.accent;
  const buttonText = buttons.text ?? (buttons.variant === "outline" ? buttonFill : "#FFFFFF");

  return (
    <main className={styles.editorPage}>
      <header className={styles.editorHeading}>
        <h1>Dostosuj wygląd kalkulatora</h1>
        <p>Dopasuj go do swojej strony. Każdą zmianę zobaczysz od razu w podglądzie.</p>
      </header>
      <div className={styles.editorWorkspace}>
        <aside className={styles.themePanel} aria-labelledby="calculator-theme">
          <h2 id="calculator-theme">Motyw i typografia</h2>
          <ColorSettings
            colors={colors}
            buttonContrast={{
              text: buttonText,
              background: buttons.variant === "filled" ? buttonFill : colors.background,
            }}
            onSelectPalette={selectPalette}
            onUpdateColor={updateColor}
          />
          <TypographySettings typography={typography} onChange={setTypography} />
        </aside>
        <CalculatorPreview
          colors={colors}
          buttons={buttons}
          typography={typography}
          widgetWidth={widgetWidth}
          widgetSize={widgetSize}
        />
        <aside className={styles.elementsPanel} aria-labelledby="calculator-elements">
          <h2 id="calculator-elements">Elementy kalkulatora</h2>
          <WidgetSizeSettings
            size={widgetSize}
            width={widgetWidth}
            customWidth={customWidth}
            onSelect={setWidgetSize}
            onWidthChange={setCustomWidth}
          />
          <ButtonSettings
            appearance={buttons}
            fill={buttonFill}
            text={buttonText}
            onVariantChange={setButtonVariant}
            onChange={(appearance) => setButtonStyles((previous) => ({ ...previous, [appearance.variant]: appearance }))}
          />
        </aside>
      </div>
    </main>
  );
}

export default EditorPage;
