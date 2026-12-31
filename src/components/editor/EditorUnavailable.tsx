import { useEffect, useState } from "react";
import { Link } from "react-router";
import styles from "./EditorUnavailable.module.css";

function EditorUnavailable() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (copyState !== "copied") return;
    const timeout = window.setTimeout(() => setCopyState("idle"), 2000);
    return () => window.clearTimeout(timeout);
  }, [copyState]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.brand}>Kalkulator darowizn</Link>
      <div className={styles.card}>
        <div>
          <h1>Otwórz edytor<br />na komputerze</h1>
          <p>Dostosowywanie wyglądu jest dostępne wyłącznie w wersji desktop. Otwórz ten sam link na komputerze, aby kontynuować.</p>
          <p>Osadzony kalkulator działa także na telefonach.</p>
        </div>
        <button type="button" className={styles.copy} onClick={copyLink} aria-live="polite">
          {copyState === "copied" ? "Skopiowano!" : "Kopiuj link do edytora"}
        </button>
        {copyState === "failed" && (
          <p role="alert">Nie udało się skopiować linku. Skopiuj adres z paska przeglądarki.</p>
        )}
        <Link to="/" className={styles.back}>Powrót</Link>
      </div>
    </div>
  );
}

export default EditorUnavailable;
