import { contrastRatio, MIN_TEXT_CONTRAST } from "../../utils/contrast";
import type { ColorsProps } from "../../types/colorPalette";
import styles from "../ColorSettings.module.css";

export default function ContrastSummary({ colors }: ColorsProps) {
  const contrasts = [
    { label: "Tekst przycisku", ratio: contrastRatio("#FFFFFF", colors.accent) },
    { label: "Tekst na karcie", ratio: contrastRatio(colors.text, colors.card) },
    { label: "Tekst na tle", ratio: contrastRatio(colors.text, colors.background) },
  ];

  return (
    <section className={styles.contrastBox} aria-label="Kontrast tekstu">
      <h3>Kontrast tekstu · AA</h3>
      {contrasts.map(({ label, ratio }) => {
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
    </section>
  );
}

