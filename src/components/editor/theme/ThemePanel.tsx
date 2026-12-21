import type useEditorDraft from "../../../hooks/useEditorDraft";
import { getPreviewAppearance } from "../../../utils/getPreviewAppearance";
import ColorSettings from "./colors/ColorSettings";
import TypographySettings from "./typography/TypographySettings";
import styles from "./ThemePanel.module.css";

type Props = Pick<ReturnType<typeof useEditorDraft>, "selectPalette" | "draft" | "updateDraft" | "applyCustomFont" | "removeCustomFont">;

function ThemePanel({ draft, selectPalette, updateDraft, applyCustomFont, removeCustomFont }: Props) {
  const { colors, typography, customFont } = draft;
  const { buttons, buttonFill, buttonText } = getPreviewAppearance(draft);

  return (
    <aside className={styles.themePanel} aria-labelledby="calculator-theme">
      <h2 id="calculator-theme">Motyw i typografia</h2>
      <ColorSettings
        colors={colors}
        buttonContrast={{
          text: buttonText,
          background: buttons.variant === "filled" ? buttonFill : colors.background,
        }}
        onSelectPalette={selectPalette}
        onUpdateColor={(key, value) => updateDraft((previous) => ({
          colors: { ...previous.colors, [key]: value },
        }))}
      />
      <TypographySettings
        typography={typography}
        customFont={customFont}
        onChange={(typography) => updateDraft({ typography })}
        onApplyCustomFont={applyCustomFont}
        onRemoveCustomFont={removeCustomFont}
      />
    </aside>
  );
}

export default ThemePanel;
