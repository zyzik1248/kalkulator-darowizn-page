import { contrastRatio, MIN_TEXT_CONTRAST } from "../../../../utils/contrast";
import type { ColorSettingsProps } from "../../../../types/colorPalette";
import styles from "./ColorSettings.module.css";

export default function ContrastSummary({ colors, buttonContrast }: Pick<ColorSettingsProps, "colors" | "buttonContrast">) {
  const contrasts = [
    { label: "Tekst przycisku", ...buttonContrast },
    { label: "Tekst na karcie", text: colors.text, background: colors.card },
    { label: "Tekst pomocniczy", text: "#5A5D6B", background: colors.background },
  ];

  return (
    <section className={styles.contrastBox} aria-label="Kontrast tekstu">
      <h3>Kontrast tekstu · AA</h3>
      {contrasts.map(({ label, text, background }) => {
        const ratio = contrastRatio(text, background);
        const meetsThreshold = ratio >= MIN_TEXT_CONTRAST;
        const formattedRatio = ratio.toFixed(2).replace(".", ",");

        return (
          <div className={styles.contrastRow} key={label}>
            <span>{label}</span>
            <strong className={meetsThreshold ? styles.contrastPass : styles.contrastFail}>
              {formattedRatio}:1 {meetsThreshold ? "✓" : "— za niski"}
            </strong>
          </div>
        );
      })}
      <details>
        <summary>Sprawdź szczegóły →</summary>
        {contrasts.map(({ label, text, background }) => (
          <p key={label}>{label}<br />{text} na {background}</p>
        ))}
      </details>
    </section>
  );
}

