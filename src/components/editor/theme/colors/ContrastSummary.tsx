import type { WidgetContrast } from "../../../../utils/widgetContrast";
import styles from "./ColorSettings.module.css";

export default function ContrastSummary({ contrasts }: { contrasts: WidgetContrast }) {
  return (
    <section className={styles.contrastBox} aria-label="Kontrast tekstu">
      <h3>Kontrast tekstu · AA</h3>
      <div role="status" aria-atomic="true">
        <p>Wymagany kontrast · 4,5:1</p>
        {contrasts.map(pair => (
          <div className={styles.contrastRow} key={pair.label}>
            <span>{pair.label}</span>
            <strong className={pair.passes ? styles.contrastPass : styles.contrastFail}>
              {pair.formatted}<span className="sr-only">{pair.passes ? " — spełnia wymaganie" : " — za niski"}</span>
            </strong>
          </div>
        ))}
      </div>
      <details>
        <summary>Sprawdź szczegóły →</summary>
        {contrasts.map(pair => (
          <p key={pair.label}>{pair.label} · {pair.formatted} {pair.surfaceName} {pair.passes ? "✓" : "— za niski"}
            <br />{pair.text} na {pair.background}</p>
        ))}
      </details>
    </section>
  );
}
