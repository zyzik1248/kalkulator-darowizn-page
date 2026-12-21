import { useEditorFontFaces } from "./useEditorFontFaces";
import useEditorDraftState from "./useEditorDraftState";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { defaultEditorDraft, type EditorDraft } from "../constants/editorDraft";
import { defaultTypography } from "../constants/typography";
import { loadCustomFontFaces } from "../utils/customFont";
import { openDraftStorage, readEditorDraft, writeEditorDraft } from "../utils/editorDraftStorage";
import type { CustomFontUpload } from "../constants/typography";

type SaveStatus = "loading" | "saving" | "saved" | "error" | "unavailable";

function useEditorDraft() {
  const { draft, revision, fieldEvents, loadDraft, updateDraft, selectPalette, controls } = useEditorDraftState();
  const [isReady, setReady] = useState(false);
  const [restoreMessage, setRestoreMessage] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("loading");
  const storage = useRef<IDBDatabase | null>(null);
  const restoredDraft = useRef<EditorDraft | null>(defaultEditorDraft);
  const rememberFaces = useEditorFontFaces(draft.customFont);

  useEffect(() => {
    let active = true;

    async function restoreDraft() {
      try {
        const database = await openDraftStorage();
        if (!active) {
          database.close();
          return;
        }

        let saved = await readEditorDraft(database).catch((error: unknown) => {
          database.close();
          throw error;
        });
        if (!active) {
          database.close();
          return;
        }
        storage.current = database;

        if (saved?.customFont) {
          const { font, files } = saved.customFont;
          try {
            const faces = await loadCustomFontFaces(files, font.family);
            if (!active) return;
            rememberFaces(saved.customFont, faces);
          } catch {
            if (!active) return;
            saved = {
              ...saved,
              customFont: undefined,
              typography: {
                ...saved.typography,
                font: typeof saved.typography.font === "string" ? saved.typography.font : defaultTypography.font,
              },
            };
            setRestoreMessage("Nie udało się przywrócić własnego fontu.");
          }
        }

        if (saved) {
          restoredDraft.current = { ...defaultEditorDraft, ...saved };
          loadDraft(restoredDraft.current);
        }
        setSaveStatus("saved");
      } catch {
        if (active) setSaveStatus("unavailable");
      } finally {
        if (active) setReady(true);
      }
    }

    void restoreDraft();
    return () => {
      active = false;
      storage.current?.close();
      storage.current = null;
    };
  }, [loadDraft, rememberFaces]);

  useLayoutEffect(() => {
    const database = storage.current;
    if (!isReady || !database || draft === restoredDraft.current) return;

    // Once edited, returning to the restored version also requires a write.
    restoredDraft.current = null;
    setSaveStatus("saving");
    let active = true;
    void writeEditorDraft(database, draft).then(
      () => { if (active) setSaveStatus("saved"); },
      () => { if (active) setSaveStatus("error"); },
    );
    return () => { active = false; };
  }, [draft, isReady]);

  function importDraft(imported: EditorDraft, faces: FontFace[]) {
    if (imported.customFont) rememberFaces(imported.customFont, faces);
    loadDraft(imported);
    setRestoreMessage("");
  }

  function applyCustomFont(upload: CustomFontUpload, faces: FontFace[]) {
    rememberFaces(upload, faces);
    updateDraft((previous) => ({
      customFont: upload,
      typography: { ...previous.typography, font: upload.font },
    }));
    if (storage.current) setRestoreMessage("");
  }

  function removeCustomFont() {
    updateDraft((previous) => ({
      customFont: undefined,
      typography: { ...previous.typography, font: defaultTypography.font },
    }));
  }

  return { draft, revision, fieldEvents, selectPalette, controls, isReady, restoreMessage, saveStatus, importDraft, updateDraft, applyCustomFont, removeCustomFont };
}

export default useEditorDraft;
