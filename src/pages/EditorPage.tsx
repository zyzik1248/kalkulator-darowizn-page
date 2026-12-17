import CalculatorPreview from "../components/CalculatorPreview";
import ColorSettings from "../components/ColorSettings";
import TypographySettings from "../components/TypographySettings";
import SettingsPanel from "../components/editor/settings/SettingsPanel";
import useEditorDraft from "../hooks/useEditorDraft";
import { getPreviewAppearance } from "../utils/getPreviewAppearance";
import styles from "./EditorPage.module.css";

function EditorPage() {
  const { draft, isReady, restoreMessage, saveMessage, updateDraft, applyCustomFont, removeCustomFont } = useEditorDraft();
  const { colors, typography, customFont, widgetSize, previewDevice } = draft;
  const { widgetWidth, buttons, buttonFill, buttonText } = getPreviewAppearance(draft);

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
          header={draft.header}
          card={draft.card}
          typography={typography}
          widgetWidth={widgetWidth}
          widgetSize={widgetSize}
          device={previewDevice}
          onDeviceChange={(previewDevice) => updateDraft({ previewDevice })}
        />
        <SettingsPanel draft={draft} updateDraft={updateDraft} />
      </div>}
    </main>
  );
}

export default EditorPage;
