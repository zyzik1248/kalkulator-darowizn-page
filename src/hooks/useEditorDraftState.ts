import { useCallback, useReducer, useRef, type FocusEvent } from "react";
import { defaultEditorDraft, type EditorDraft } from "../constants/editorDraft";
import type { ColorPalette } from "../types/colorPalette";
import { editorDraftReducer, initialDraftState, type DraftPatch } from "../utils/editorDraftReducer";

export default function useEditorDraftState() {
  const [{ draft, history, revision }, dispatch] = useReducer(editorDraftReducer, defaultEditorDraft, initialDraftState);
  const session = useRef(0);
  const group = useRef<string>(undefined);
  const endEditing = () => { group.current = undefined; };

  function startEditing(event: FocusEvent) {
    const field = event.target;
    const typing = field instanceof HTMLTextAreaElement ||
      (field instanceof HTMLInputElement && ["text", "number", "range"].includes(field.type));
    group.current = typing ? String(++session.current) : undefined;
  }

  return {
    draft, revision,
    fieldEvents: {
      onFocusCapture: startEditing,
      onBlur: endEditing,
      onClickCapture: (event: React.MouseEvent) => {
        if (event.target instanceof Element && event.target.closest("button")) endEditing();
      },
    },
    loadDraft: useCallback((draft: EditorDraft) => dispatch({ type: "load", draft }), []),
    updateDraft: (patch: DraftPatch) => dispatch({ type: "update", patch, group: group.current }),
    selectPalette: (colors: ColorPalette) => dispatch({ type: "update", patch: { colors } }),
    controls: {
      canUndo: history.past.length > 0,
      canRedo: history.future.length > 0,
      undo: () => dispatch({ type: "undo" }),
      redo: () => dispatch({ type: "redo" }),
    },
  };
}
