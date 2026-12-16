import { useState } from "react";
import CalculatorWidget from "./CalculatorWidget";
import type { ColorsProps } from "../types/colorPalette";
import styles from "./CalculatorPreview.module.css";

const previewDevices = [
  { value: "desktop", label: "Komputer" },
  { value: "phone", label: "Telefon" },
] as const;

type PreviewDevice = (typeof previewDevices)[number]["value"];

function CalculatorPreview({ colors }: ColorsProps) {
  const [device, setDevice] = useState<PreviewDevice>("desktop");
  const isPhone = device === "phone";

  return (
    <section className={styles.previewArea} aria-label="Podgląd kalkulatora" data-device={device}>
      <div className={styles.previewHeading}>
        <span className={styles.previewHeadingLabel}>Podgląd na żywo</span>
        <div className={styles.previewDevices} role="radiogroup" aria-label="Widok podglądu">
          {previewDevices.map(({ value, label }) => (
            <label key={value} className={styles.previewDevice}>
              <input
                type="radio"
                name="preview-device"
                value={value}
                checked={device === value}
                onChange={() => setDevice(value)}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>
      <div className={styles.previewBrowser}>
        <div className={styles.browserBar}>
          <span className={styles.browserDots} aria-hidden="true" />
          <span>{isPhone ? "Podgląd telefonu" : "twoja-strona.pl / wesprzyj-nas"}</span>
          <span className={styles.browserWidth}>{isPhone ? "390 px" : "1240 px"}</span>
        </div>
        <div className={styles.previewCanvas}>
          <CalculatorWidget colors={colors} />
        </div>
      </div>
    </section>
  );
}

export default CalculatorPreview;
