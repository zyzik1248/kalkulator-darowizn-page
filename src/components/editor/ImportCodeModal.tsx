import { useRef, useState } from "react";
import { getWidgetWidth, widgetSizes } from "../../constants/widgetSizes";
import { readEmbedCode } from "../../utils/readEmbedCode";
import Modal from "../ui/Modal";
import styles from "./EmbedCodeModal.module.css";

type Result = Awaited<ReturnType<typeof readEmbedCode>>;

export default function ImportCodeModal({ onClose, onImport }: {
  onClose: () => void;
  onImport: (result: Result) => void;
}) {
  const field = useRef<HTMLTextAreaElement>(null);
  const request = useRef(0);
  const [result, setResult] = useState<Result>();
  const [message, setMessage] = useState("");

  async function inspect(code: string) {
    const id = ++request.current;
    setResult(undefined);
    setMessage("");
    if (!code.trim()) return;
    try {
      const parsed = await readEmbedCode(code);
      if (id === request.current) setResult(parsed);
    } catch (error) {
      if (id === request.current) setMessage(error instanceof Error && error.message.startsWith("Ta wersja")
        ? error.message : "Nie udało się odczytać ustawień. Wklej cały kod osadzenia wygenerowany w edytorze.");
    }
  }

  const draft = result?.draft;
  const width = draft && getWidgetWidth(draft.widgetSize, draft.customWidth);
  return (
    <Modal title="Wczytaj kalkulator z kodu osadzenia" onClose={onClose} className={styles.modal} initialFocus={field}>
      <p id="import-code-help">W edytorze swojej strony otwórz blok HTML z kalkulatorem. Skopiuj cały fragment od <code>&lt;donation-calculator</code> do <code>&lt;/script&gt;</code> i wklej go tutaj.</p>
      <label htmlFor="import-code">Kod osadzenia</label>
      <textarea id="import-code" ref={field} className={styles.importCode} rows={6} spellCheck={false}
        aria-describedby="import-code-help" onChange={event => void inspect(event.target.value)} />
      {message && <p role="alert">{message}</p>}
      {draft && <section className={styles.summary} aria-label="Podsumowanie ustawień">
        <strong>{draft.typography.foundationName || "Kalkulator bez nazwy fundacji"}</strong>
        <p>{draft.header.title}</p>
        <p>Rozmiar: {widgetSizes.find(item => item.value === draft.widgetSize)?.label} · {width ? width + " px" : "100%"}</p>
        <p>Krój pisma: {typeof draft.typography.font === "string" ? draft.typography.font : draft.typography.font.name}</p>
        <p>Kwoty jednorazowe: {draft.amounts.once.options.map(option => option.value + " zł").join(", ")}</p>
        <p>Kwoty miesięczne: {draft.amounts.monthly.options.map(option => option.value + " zł").join(", ")}</p>
      </section>}
      <p>Wczytanie zastąpi obecny szkic.</p>
      <div className={styles.actions}>
        <button type="button" onClick={onClose}>Anuluj</button>
        <button type="button" className={styles.primary} disabled={!result}
          onClick={() => result && onImport(result)}>Wczytaj do edytora</button>
      </div>
    </Modal>
  );
}
