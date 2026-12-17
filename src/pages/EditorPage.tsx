import AppearanceSettingsGroup from "../components/AppearanceSettingsGroup";
import ButtonSettings from "../components/ButtonSettings";
import CalculatorPreview from "../components/CalculatorPreview";
import CardSettings from "../components/CardSettings";
import ColorSettings from "../components/ColorSettings";
import FieldSettings from "../components/FieldSettings";
import TypographySettings from "../components/TypographySettings";
import WidgetSizeSettings from "../components/WidgetSizeSettings";
import { defaultAppearance, isDefaultAppearance } from "../constants/editorDraft";
import { getWidgetWidth } from "../constants/widgetSizes";
import useEditorDraft from "../hooks/useEditorDraft";
import styles from "./EditorPage.module.css";

function EditorPage() {
  const { draft, isReady, restoreMessage, saveMessage, updateDraft, applyCustomFont, removeCustomFont } = useEditorDraft();
  const { colors, typography, customFont, widgetSize, customWidth, buttonVariant, buttonStyles, previewDevice } = draft;
  const widgetWidth = getWidgetWidth(widgetSize, customWidth);
  const buttons = buttonStyles[buttonVariant];
  const buttonFill = buttons.fill ?? colors.accent;
  const buttonText = buttons.text ?? (buttons.variant === "outline" ? buttonFill : "#FFFFFF");

  return (
    <main className={styles.editorPage}>
      <header className={styles.editorHeading}>
        <h1>Dostosuj wygląd kalkulatora</h1>
        <p>Dopasuj go do swojej strony. Każdą zmianę zobaczysz od razu w podglądzie.</p>
        <div role="status">{!isReady ? "Wczytywanie szkicu…" : restoreMessage || saveMessage}</div>
      </header>
      {isReady && <div className={styles.editorWorkspace}>
        <aside className={styles.themePanel} aria-labelledby="calculator-theme">
          <h2 id="calculator-theme">Motyw i typografia</h2>
          <ColorSettings
            colors={colors}
            buttonContrast={{
              text: buttonText,
              background: buttons.variant === "filled" ? buttonFill : colors.background,
            }}
            onSelectPalette={(colors) => updateDraft({ colors })}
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
        <CalculatorPreview
          colors={colors}
          buttons={buttons}
          fieldRadius={draft.fieldRadius}
          card={draft.card}
          typography={typography}
          widgetWidth={widgetWidth}
          widgetSize={widgetSize}
          device={previewDevice}
          onDeviceChange={(previewDevice) => updateDraft({ previewDevice })}
        />
        <aside className={styles.elementsPanel} aria-labelledby="calculator-elements">
          <h2 id="calculator-elements" className="sr-only">Ustawienia kalkulatora</h2>
          <div className={styles.tabs} role="tablist" aria-labelledby="calculator-elements">
            <button type="button" role="tab" id="appearance-tab" aria-selected="true" aria-controls="appearance-panel">
              Wygląd
            </button>
            <button type="button" role="tab" aria-selected="false" disabled>Teksty</button>
            <button type="button" role="tab" aria-selected="false" disabled>Kwoty</button>
          </div>
          <div role="tabpanel" id="appearance-panel" aria-labelledby="appearance-tab">
            <AppearanceSettingsGroup
              isDefault={isDefaultAppearance(draft)}
              onReset={() => updateDraft(defaultAppearance)}
            >
              <WidgetSizeSettings
                size={widgetSize}
                width={widgetWidth}
                customWidth={customWidth}
                onSelect={(widgetSize) => updateDraft({ widgetSize })}
                onWidthChange={(customWidth) => updateDraft({ customWidth })}
              />
              <ButtonSettings
                appearance={buttons}
                fill={buttonFill}
                text={buttonText}
                onVariantChange={(buttonVariant) => updateDraft({ buttonVariant })}
                onChange={(appearance) => updateDraft((previous) => ({
                  buttonStyles: { ...previous.buttonStyles, [appearance.variant]: appearance },
                }))}
              />
              <FieldSettings
                radius={draft.fieldRadius}
                onChange={(fieldRadius) => updateDraft({ fieldRadius })}
              />
              <CardSettings card={draft.card} onChange={(card) => updateDraft({ card })} />
            </AppearanceSettingsGroup>
          </div>
        </aside>
      </div>}
    </main>
  );
}

export default EditorPage;
