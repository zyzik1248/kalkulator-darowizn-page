import { useId, useRef, useState } from "react";
import ColorModal from "../../theme/colors/ColorModal";
import PixelField from "../../shared/PixelField";
import type { ButtonAppearance } from "../../../../types/buttonAppearance";
import styles from "./ButtonSettings.module.css";
import panelStyles from "../../shared/Settings.module.css";

const buttonVariants = [
  { value: "filled", label: "Pełny" },
  { value: "outline", label: "Obrys" },
] as const;
type ColorField = { key: "fill" | "text"; label: string };

type Props = {
  appearance: ButtonAppearance;
  fill: string;
  text: string;
  onChange: (appearance: ButtonAppearance) => void;
  onVariantChange: (variant: ButtonAppearance["variant"]) => void;
};

function ButtonSettings({ appearance, fill, text, onChange, onVariantChange }: Props) {
  const id = useId();
  const [colorField, setColorField] = useState<ColorField>();
  const textPicker = useRef<HTMLButtonElement>(null);
  const isOutline = appearance.variant === "outline";
  const colorFields: ColorField[] = [
    { key: "fill", label: isOutline ? "Kolor obrysu" : "Tło przycisku" },
    { key: "text", label: "Tekst przycisku" },
  ];
  const colors = { fill, text };

  return (
    <details className={panelStyles.dividedSection}>
      <summary>Przyciski</summary>
      <fieldset className={styles.variants} aria-label="Styl przycisku">
        {buttonVariants.map(({ value, label }) => (
          <label key={value}>
            <input
              type="radio"
              name={`${id}-variant`}
              checked={appearance.variant === value}
              onChange={() => onVariantChange(value)}
            />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      {colorFields.map((field) => (
        <div className={styles.colorRow} key={field.key}>
          <span>{field.label}</span>
          <button className={styles.colorPicker} ref={field.key === "text" ? textPicker : undefined} type="button" aria-label={`Zmień kolor: ${field.label}, ${colors[field.key]}`} onClick={() => setColorField(field)}>
            <span className={styles.swatch} style={{ backgroundColor: colors[field.key] }} aria-hidden="true" />
            {colors[field.key]}
          </button>
          {field.key === "text" && !isOutline && appearance.text !== undefined && (
            <button type="button" className={styles.restoreAuto} onClick={() => {
              textPicker.current?.focus();
              onChange({ ...appearance, text: undefined });
            }}>
              Przywróć automatyczny dobór
            </button>
          )}
        </div>
      ))}
      <div className={styles.dimensions}>
        {isOutline && (
          <PixelField
            label="Grubość obrysu"
            value={appearance.outlineWidth ?? 2}
            min={1}
            max={8}
            onChange={(outlineWidth) => onChange({ ...appearance, outlineWidth })}
          />
        )}
        <PixelField
          key={appearance.variant}
          label="Zaokrąglenie"
          value={appearance.radius}
          min={0}
          max={48}
          onChange={(radius) => onChange({ ...appearance, radius })}
        />
      </div>
      {colorField && (
        <ColorModal
          label={colorField.label}
          value={colors[colorField.key]}
          suggestions={[fill, "#FFFFFF", "#1A1B22"]}
          onClose={() => setColorField(undefined)}
          onApply={(hex) => onChange({ ...appearance, [colorField.key]: hex })}
        />
      )}
    </details>
  );
}

export default ButtonSettings;
