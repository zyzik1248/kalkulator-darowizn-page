import { createContext, useCallback, useContext, useEffect, useState } from "react";

// A draft holds the text shown in a pixel field while it differs from the applied value.
// For example, clearing the field leaves the last valid size in the calculator.
// Sharing drafts by field ID lets "Restore defaults" clear them all at once.
export function usePixelDrafts() {
  const [values, setValues] = useState<Record<string, string>>({});
  const setValue = useCallback((id: string, value?: string) => {
    setValues((previous) => {
      if (previous[id] === value) return previous;
      const next = { ...previous };
      if (value === undefined) delete next[id];
      else next[id] = value;
      return next;
    });
  }, []);

  return { values, setValue, clear: () => setValues({}) };
}

export const PixelDraftContext = createContext<ReturnType<typeof usePixelDrafts> | null>(null);

export function usePixelDraft(id: string) {
  const group = useContext(PixelDraftContext);
  const [local, setLocal] = useState<string>();
  const setValue = group?.setValue;

  // Switching button variants unmounts the previous variant's fields.
  useEffect(() => () => setValue?.(id, undefined), [id, setValue]);

  if (!group) return [local, setLocal] as const;
  return [group.values[id], (text?: string) => group.setValue(id, text)] as const;
}
