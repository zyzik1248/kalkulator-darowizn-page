const historyLimit = 50;

type History<T> = {
  past: T[];
  present: T;
  future: T[];
  group?: string;
};

type Action<T> =
  | { type: "load"; settings: T }
  | { type: "edit"; patch: Partial<T>; group?: string }
  | { type: "endGroup" | "undo" | "redo" };

export function createEditorHistory<T>(settings: T): History<T> {
  return { past: [], present: settings, future: [] };
}

export function editorHistoryReducer<T>(state: History<T>, action: Action<T>): History<T> {
  const { past, present, future } = state;

  switch (action.type) {
    case "load":
      return createEditorHistory(action.settings);
    case "edit": {
      const keys = Object.keys(action.patch) as (keyof T)[];
      if (keys.every(key => Object.is(present[key], action.patch[key]))) return state;
      const continuing = action.group !== undefined && action.group === state.group;
      return {
        past: continuing ? past : [...past, present].slice(-historyLimit),
        present: { ...present, ...action.patch },
        future: [],
        group: action.group,
      };
    }
    case "endGroup":
      return state.group === undefined ? state : { ...state, group: undefined };
    case "undo": {
      const previous = past.at(-1);
      if (previous === undefined) return state;
      return { past: past.slice(0, -1), present: previous, future: [...future, present] };
    }
    case "redo": {
      const next = future.at(-1);
      if (next === undefined) return state;
      return { past: [...past, present], present: next, future: future.slice(0, -1) };
    }
  }
}
