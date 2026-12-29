import { useEffect, useId, useRef, useState } from "react";
import type { EditorDraft } from "../../constants/editorDraft";
import { createEmbedCode } from "../../utils/createEmbedCode";
import { getWidgetContrast } from "../../utils/widgetContrast";
import Modal from "../ui/Modal";
import styles from "./EmbedCodeModal.module.css";

export default function EmbedCodeModal({ draft, onClose }: { draft: EditorDraft; onClose: () => void }) {
  const [code, setCode] = useState("");
  const [failed, setFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const warnings = getWidgetContrast(draft).filter(pair => !pair.passes);
  const codeId = useId();
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let active = true;
    createEmbedCode(draft).then(
      result => { if (active) setCode(result); },
      () => { if (active) setFailed(true); },
    );
    return () => { active = false; };
  }, [draft]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
    } catch {
      setExpanded(true);
      setCopyState("manual");
    }
  }

  useEffect(() => {
    if (expanded && copyState === "manual") {
      field.current?.focus();
      field.current?.select();
    }
  }, [expanded, copyState]);

  return (
    <Modal title="Dodaj kalkulator do swojej strony" className={styles.modal} onClose={onClose}>
      <p>Skopiuj kod i wklej go w blok HTML na stronie fundacji.</p>
      <div className={styles.summary}>
        <strong>{draft.typography.foundationName.trim() || "Kalkulator darowizn"}</strong>
        <p>Kod zawiera aktualne ustawienia. Po ich zmianie skopiuj go ponownie.</p>
      </div>
      {warnings.length > 0 && (
        <div className={styles.summary} id={`${codeId}-warning`}>
          <strong>Za niski kontrast tekstu</strong>
          <p>Wróć do edycji i popraw te kolory przed opublikowaniem kalkulatora. Wymagany kontrast to 4,5:1.</p>
          <ul>{warnings.map(pair => <li key={pair.label}>{pair.label} · {pair.formatted} {pair.surfaceName}</li>)}</ul>
        </div>
      )}
      {code ? (
        <div className={styles.codePanel}>
          <span className={styles.codeLabel} id={`${codeId}-label`}>Kod HTML</span>
          {expanded ? (
            <textarea id={codeId} aria-labelledby={`${codeId}-label`} ref={field}
              readOnly wrap="soft" spellCheck={false} rows={14} value={code}
            />
          ) : (
            <pre id={codeId} aria-labelledby={`${codeId}-label`} className={styles.excerpt}>
              {code.split("\n", 7).join("\n")}
            </pre>
          )}
          <button type="button" aria-expanded={expanded} aria-controls={codeId} onClick={() => setExpanded(!expanded)}>
            {expanded ? "Zwiń kod" : "Pokaż cały kod"}
          </button>
        </div>
      ) : <p role="status">{failed ? "Nie udało się przygotować kodu. Sprawdź ustawienia fontu i spróbuj ponownie." : "Przygotowywanie kodu…"}</p>}
      <div role="status">
        {copyState === "manual" && "Skopiuj zaznaczony kod skrótem Ctrl+C lub ⌘C."}
        {copyState === "copied" && "Skopiowano kod."}
      </div>
      <div className={styles.actions}>
        <button type="button" onClick={onClose}>Wróć do edycji</button>
        <button type="button" className={styles.primary} onClick={copyCode}
          aria-describedby={warnings.length ? `${codeId}-warning` : undefined} disabled={!code}>Kopiuj kod</button>
      </div>
    </Modal>
  );
}
