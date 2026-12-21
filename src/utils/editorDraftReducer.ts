import type { EditorDraft, EditorSettings } from "../constants/editorDraft";
import { createEditorHistory, editorHistoryReducer } from "./editorHistoryReducer";

export type DraftPatch = Partial<EditorDraft> | ((previous: EditorDraft) => Partial<EditorDraft>);
type Action =
  | { type: "load"; draft: EditorDraft }
  | { type: "update"; patch: DraftPatch; group?: string }
  | { type: "undo" | "redo" };

function splitDraft<T extends Partial<EditorDraft>>(draft: T) {
  const { previewDevice, previewScales, ...settings } = draft;
  return { previewDevice, previewScales, settings };
}

export function initialDraftState(draft: EditorDraft) {
  const { settings } = splitDraft(draft);
  return { draft, history: createEditorHistory<EditorSettings>(settings), revision: 0 };
}

// Controls may emit a fresh object on blur even when all its values stayed the same.
function equalSetting(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  const prototype = Object.getPrototypeOf(a);
  if (prototype !== Object.getPrototypeOf(b) || (prototype !== Object.prototype && !Array.isArray(a))) return false;
  const entries = Object.entries(a);
  return entries.length === Object.keys(b).length &&
    entries.every(([key, value]) => Object.hasOwn(b, key) && equalSetting(value, Reflect.get(b, key)));
}

export function editorDraftReducer(state: ReturnType<typeof initialDraftState>, action: Action) {
  if (action.type === "load") return { ...initialDraftState(action.draft), revision: state.revision + 1 };
  let history = state.history;
  let { previewDevice, previewScales } = state.draft;
  if (action.type === "update") {
    const patch = typeof action.patch === "function" ? action.patch(state.draft) : action.patch;
    const { previewDevice: device, previewScales: scales, settings } = splitDraft(patch);
    previewDevice = device ?? previewDevice;
    previewScales = scales ?? previewScales;
    if (Object.entries(settings).some(([key, value]) => !equalSetting(value, Reflect.get(history.present, key)))) {
      history = editorHistoryReducer(history, { type: "edit", patch: settings, group: action.group });
    }
  } else {
    history = editorHistoryReducer(history, action);
  }
  if (history === state.history && previewDevice === state.draft.previewDevice && previewScales === state.draft.previewScales) return state;
  return {
    history,
    draft: { ...history.present, previewDevice, previewScales },
    revision: action.type === "update" ? state.revision : state.revision + 1,
  };
}
