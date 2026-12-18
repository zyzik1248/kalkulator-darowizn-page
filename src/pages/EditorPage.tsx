import { useState } from "react";
import type { DonationPeriod } from "../types/donationAmounts";
import CalculatorPreview from "../components/editor/preview/CalculatorPreview";
import SettingsPanel from "../components/editor/settings/SettingsPanel";
import ThemePanel from "../components/editor/theme/ThemePanel";
import useEditorDraft from "../hooks/useEditorDraft";
import { getPreviewAppearance } from "../utils/getPreviewAppearance";
import styles from "./EditorPage.module.css";

function EditorPage() {
  const [period, setPeriod] = useState<DonationPeriod>("once");
  const { draft, isReady, restoreMessage, saveMessage, updateDraft, applyCustomFont, removeCustomFont } = useEditorDraft();
  const { colors, typography, widgetSize, previewDevice } = draft;
  const { widgetWidth, buttons } = getPreviewAppearance(draft);

  return (
    <main className={styles.editorPage}>
      <header className={styles.editorHeading}>
        <h1>Dostosuj wygląd kalkulatora</h1>
        <p>Dopasuj go do swojej strony. Każdą zmianę zobaczysz od razu w podglądzie.</p>
        <div role="status">{!isReady ? "Wczytywanie szkicu…" : restoreMessage || saveMessage}</div>
      </header>
      {isReady && <div className={styles.editorWorkspace}>
        <ThemePanel
          draft={draft}
          updateDraft={updateDraft}
          applyCustomFont={applyCustomFont}
          removeCustomFont={removeCustomFont}
        />
        <CalculatorPreview
          amounts={draft.amounts}
          customAmounts={draft.customAmounts}
          previewPeriod={period}
          onPeriodChange={setPeriod}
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
        <SettingsPanel
          draft={draft}
          updateDraft={updateDraft}
          period={period}
          setPeriod={setPeriod}
        />
      </div>}
    </main>
  );
}

export default EditorPage;
