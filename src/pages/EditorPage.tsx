import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { foundationNamePlaceholder } from "../constants/typography";
import { HistoryRevision } from "../components/editor/shared/historyRevision";
import EditorHistoryControls from "../components/editor/EditorHistoryControls";
import { Activity, useEffect, useState } from "react";
import type { DonationPeriod } from "../types/donationAmounts";
import EditorUnavailable from "../components/editor/EditorUnavailable";
import CalculatorPreview from "../components/editor/preview/CalculatorPreview";
import SettingsPanel from "../components/editor/settings/SettingsPanel";
import ThemePanel from "../components/editor/theme/ThemePanel";
import useEditorDraft from "../hooks/useEditorDraft";
import { getPreviewAppearance } from "../utils/getPreviewAppearance";
import styles from "./EditorPage.module.css";

const desktop = window.matchMedia("(min-width: 1025px)");

function EditorPage() {
  const [available, setAvailable] = useState(desktop.matches);
  const [opened, setOpened] = useState(desktop.matches);

  useEffect(() => {
    function resize() {
      setAvailable(desktop.matches);
      if (desktop.matches) setOpened(true);
    }

    desktop.addEventListener("change", resize);
    return () => desktop.removeEventListener("change", resize);
  }, []);

  return (
    <main className={styles.editorPage}>
      {!available && <EditorUnavailable />}
      {opened && <EditorContent available={available} />}
    </main>
  );
}

function EditorContent({ available }: { available: boolean }) {
  const [period, setPeriod] = useState<DonationPeriod>("once");
  const { draft, revision, fieldEvents, controls, selectPalette, isReady, restoreMessage, saveMessage, updateDraft, applyCustomFont, removeCustomFont } = useEditorDraft();
  const { colors, typography, widgetSize, previewDevice } = draft;
  const foundationName = typography.foundationName.trim();
  const { widgetWidth, buttons } = getPreviewAppearance(draft);

  return (
    <Activity mode={available ? "visible" : "hidden"}>
      <div className={styles.topBar}>
        <Link to="/" className={styles.backLink}>
          <ArrowLeft size={18} aria-hidden="true" />
          Powrót
        </Link>
        <span aria-hidden="true">/</span>
        <span
          className={foundationName ? styles.foundationName : styles.placeholder}
          title={foundationName || undefined}
        >
          {foundationName || foundationNamePlaceholder}
        </span>
        <EditorHistoryControls {...controls} />
      </div>
      <header className={styles.editorHeading}>
        <h1>Dostosuj wygląd kalkulatora</h1>
        <p>Dopasuj go do swojej strony. Każdą zmianę zobaczysz od razu w podglądzie.</p>
        <div role="status">{!isReady ? "Wczytywanie szkicu…" : restoreMessage || saveMessage}</div>
      </header>
      {isReady && (
        <HistoryRevision value={revision}>
          <div className={styles.editorWorkspace} {...fieldEvents}>
            <ThemePanel
              selectPalette={selectPalette}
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
              scale={draft.previewScales[previewDevice]}
              onScaleChange={(scale) => updateDraft((previous) => ({
                previewScales: { ...previous.previewScales, [previewDevice]: scale },
              }))}
              onDeviceChange={(previewDevice) => updateDraft({ previewDevice })}
            />
            <SettingsPanel
              draft={draft}
              updateDraft={updateDraft}
              period={period}
              setPeriod={setPeriod}
            />
          </div>
        </HistoryRevision>
      )}
    </Activity>
  );
}

export default EditorPage;
