import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { defaultEditorDraft } from "../constants/editorDraft";
import { defaultTypography } from "../constants/typography";
import { loadCustomFontFaces } from "../utils/customFont";
import { openDraftStorage, readEditorDraft, writeEditorDraft } from "../utils/editorDraftStorage";
import type { EditorDraft } from "../constants/editorDraft";
import type { CustomFontUpload } from "../constants/typography";

function useEditorDraft() {
  const [draft, setDraft] = useState(defaultEditorDraft);
  const [isReady, setReady] = useState(false);
  const [restoreMessage, setRestoreMessage] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const storage = useRef<IDBDatabase | null>(null);
  const restoredDraft = useRef(defaultEditorDraft);
  const activeFaces = useRef<FontFace[]>([]);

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
            faces.forEach((face) => document.fonts.add(face));
            activeFaces.current = faces;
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
          setDraft(restoredDraft.current);
        }
      } catch {
        if (active) setRestoreMessage("Zapis lokalny jest niedostępny. Zmiany mogą zniknąć po odświeżeniu.");
      } finally {
        if (active) setReady(true);
      }
    }

    void restoreDraft();
    return () => {
      active = false;
      storage.current?.close();
      storage.current = null;
      activeFaces.current.forEach((face) => document.fonts.delete(face));
      activeFaces.current = [];
    };
  }, []);

  useLayoutEffect(() => {
    const database = storage.current;
    if (!isReady || !database || draft === restoredDraft.current) return;

    let active = true;
    void writeEditorDraft(database, draft).then(
      () => { if (active) setSaveMessage(""); },
      () => { if (active) setSaveMessage("Nie udało się zapisać zmian w tej przeglądarce."); },
    );
    return () => { active = false; };
  }, [draft, isReady]);

  function updateDraft(patch: Partial<EditorDraft> | ((previous: EditorDraft) => Partial<EditorDraft>)) {
    setDraft((previous) => ({
      ...previous,
      ...(typeof patch === "function" ? patch(previous) : patch),
    }));
  }

  function applyCustomFont(upload: CustomFontUpload, faces: FontFace[]) {
    faces.forEach((face) => document.fonts.add(face));
    activeFaces.current.forEach((face) => document.fonts.delete(face));
    activeFaces.current = faces;
    updateDraft((previous) => ({
      customFont: upload,
      typography: { ...previous.typography, font: upload.font },
    }));
    if (storage.current) setRestoreMessage("");
  }

  function removeCustomFont() {
    activeFaces.current.forEach((face) => document.fonts.delete(face));
    activeFaces.current = [];
    updateDraft((previous) => ({
      customFont: undefined,
      typography: { ...previous.typography, font: defaultTypography.font },
    }));
  }

  return { draft, isReady, restoreMessage, saveMessage, updateDraft, applyCustomFont, removeCustomFont };
}

export default useEditorDraft;
