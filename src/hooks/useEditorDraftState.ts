import { useCallback, useReducer } from "react";
import { defaultEditorDraft, type EditorDraft } from "../constants/editorDraft";
import { colorFields } from "../constants/colorFields";
import type { ColorPalette } from "../types/colorPalette";
import { createEditorHistory, editorHistoryReducer } from "../utils/editorHistoryReducer";

type Patch = Partial<EditorDraft> | ((previous: EditorDraft) => Partial<EditorDraft>);
type Action =
  | { type: "load"; draft: EditorDraft }
  | { type: "update"; patch: Patch }
  | { type: "palette"; colors: ColorPalette }
  | { type: "undo" | "redo" };

function initialState(draft: EditorDraft) {
  return { draft, history: createEditorHistory(draft.colors) };
}

function reducer(state: ReturnType<typeof initialState>, action: Action) {
  if (action.type === "load") return initialState(action.draft);
  if (action.type === "update") {
    const patch = typeof action.patch === "function" ? action.patch(state.draft) : action.patch;
    const draft = { ...state.draft, ...patch };
    // A manual color edit starts a new baseline for palette changes.
    return draft.colors === state.draft.colors ? { ...state, draft } : initialState(draft);
  }

  if (action.type === "palette" && colorFields.every(({ key }) =>
    action.colors[key].toUpperCase() === state.draft.colors[key].toUpperCase())) return state;

  const history = editorHistoryReducer(state.history, action.type === "palette"
    ? { type: "edit", patch: action.colors }
    : action);
  if (history === state.history) return state;
  return { history, draft: { ...state.draft, colors: history.present } };
}

export default function useEditorDraftState() {
  const [{ draft, history }, dispatch] = useReducer(reducer, defaultEditorDraft, initialState);
  return {
    draft,
    loadDraft: useCallback((draft: EditorDraft) => dispatch({ type: "load", draft }), []),
    updateDraft: (patch: Patch) => dispatch({ type: "update", patch }),
    selectPalette: (colors: ColorPalette) => dispatch({ type: "palette", colors }),
    controls: {
      canUndo: history.past.length > 0,
      canRedo: history.future.length > 0,
      undo: () => dispatch({ type: "undo" }),
      redo: () => dispatch({ type: "redo" }),
    },
  };
}
