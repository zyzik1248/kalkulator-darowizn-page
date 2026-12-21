import { ArrowLeft, Check } from "lucide-react";
import { Link } from "react-router";
import { foundationNamePlaceholder } from "../constants/typography";
import { HistoryRevision } from "../components/editor/shared/historyRevision";
import EditorHistoryControls from "../components/editor/EditorHistoryControls";
import { Activity, useEffect, useState } from "react";
import type { DonationPeriod } from "../types/donationAmounts";
import ImportCodeModal from "../components/editor/ImportCodeModal";
import EmbedCodeModal from "../components/editor/EmbedCodeModal";
import embedStyles from "../components/editor/EmbedCodeModal.module.css";
import EditorUnavailable from "../components/editor/EditorUnavailable";
import type { PreviewState } from "../components/editor/preview/previewSteps";
import CalculatorPreview from "../components/editor/preview/CalculatorPreview";
import SettingsPanel from "../components/editor/settings/SettingsPanel";
import ThemePanel from "../components/editor/theme/ThemePanel";
import useEditorDraft from "../hooks/useEditorDraft";
import { getPreviewAppearance } from "../utils/getPreviewAppearance";
import styles from "./EditorPage.module.css";

const saveStatusText = {
  loading: "Wczytywanie szkicu…",
  saving: "Zapisywanie…",
  saved: "Wszystkie zmiany zapisane",
  error: "Nie udało się zapisać zmian",
  unavailable: "Zapis lokalny niedostępny",
};

function DraftSaveStatus({ status }: { status: keyof typeof saveStatusText }) {
  const [visibleStatus, setVisibleStatus] = useState(status);

  if (status !== "saving" && visibleStatus !== status) {
    setVisibleStatus(status);
  }

  useEffect(() => {
    if (status !== "saving") return;
    const timer = window.setTimeout(() => setVisibleStatus("saving"), 300);
    return () => window.clearTimeout(timer);
  }, [status]);

  return (
    <span role="status" aria-label="Zapis szkicu" className={styles.saveStatus}>
      <span aria-hidden="true">{visibleStatus === "saved" && <Check size={16} />}</span>
      <span>{saveStatusText[visibleStatus]}</span>
    </span>
  );
}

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
  const [preview, setPreview] = useState<PreviewState>({
    step: 1, hasExampleData: false, skippedSteps: [],
  });
  const [importOpen, setImportOpen] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(false);
  const [period, setPeriod] = useState<DonationPeriod>("once");
  const { draft, revision, fieldEvents, controls, selectPalette, isReady, restoreMessage, saveStatus, importDraft, updateDraft, applyCustomFont, removeCustomFont } = useEditorDraft();
  const { colors, typography, widgetSize, previewDevice } = draft;
  const foundationName = typography.foundationName.trim();
  const { widgetWidth, buttons } = getPreviewAppearance(draft);

  function selectPreviewStep(step: PreviewState["step"]) {
    setPreview(current => ({ ...current, step }));
  }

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
        <DraftSaveStatus status={saveStatus} />
        <button type="button" className={embedStyles.secondary} disabled={!isReady}
          aria-haspopup="dialog" onClick={() => setImportOpen(true)}>Wczytaj z kodu</button>
        <button type="button" className={embedStyles.primary} disabled={!isReady}
          aria-haspopup="dialog" onClick={() => setEmbedOpen(true)}>
          Pobierz kod osadzenia
        </button>
      </div>
      {importOpen && <ImportCodeModal onClose={() => setImportOpen(false)} onImport={({ draft, faces }) => {
        importDraft(draft, faces);
        setPreview({ step: 1, hasExampleData: false, skippedSteps: [] });
        setPeriod("once");
        setImportOpen(false);
      }} />}
      {embedOpen && <EmbedCodeModal draft={draft} onClose={() => setEmbedOpen(false)} />}
      <header className={styles.editorHeading}>
        <div>
          <h1>Dostosuj wygląd kalkulatora</h1>
          <p>Dopasuj go do swojej strony. Każdą zmianę zobaczysz od razu w podglądzie.</p>
          {restoreMessage && <div role="status">{restoreMessage}</div>}
        </div>
        <span className={styles.draftBadge}>Wersja robocza</span>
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
              preview={preview}
              onPreviewChange={setPreview}
              onSelectStep={selectPreviewStep}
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
              onOpenAmounts={() => selectPreviewStep(4)}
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
