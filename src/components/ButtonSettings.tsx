import { useId, useState } from "react";
import ColorModal from "./colors/ColorModal";
import PixelInput from "./PixelInput";
import type { ButtonAppearance } from "../types/buttonAppearance";
import styles from "./ButtonSettings.module.css";
import panelStyles from "./WidgetSizeSettings.module.css";

const buttonVariants = [
  { value: "filled", label: "Pełny" },
  { value: "outline", label: "Obrys" },
] as const;
type ColorField = { key: "fill" | "text"; label: string };

type PixelFieldProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

function PixelField({ label, value, min, max, onChange }: PixelFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  const isValid = (input: string) => /^\d+$/.test(input) && Number(input) >= min && Number(input) <= max;

  function update(input: string) {
    setDraft(input);
    if (isValid(input)) onChange(Number(input));
  }

  return (
    <div className={styles.pixelField}>
      <label className={panelStyles.widthLabel} htmlFor={id}>{label}</label>
      <div className={panelStyles.widthField}>
        <PixelInput
          id={id}
          draft={draft}
          appliedValue={value}
          min={min}
          max={max}
          aria-invalid={!isValid(draft)}
          aria-describedby={`${id}-error`}
          onDraftChange={update}
        />
        <span aria-hidden="true">px</span>
      </div>
      <p id={`${id}-error`} className={panelStyles.error} aria-live="polite">
        {!isValid(draft) && `Wpisz liczbę całkowitą od ${min} do ${max} px.`}
      </p>
    </div>
  );
}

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
  const isOutline = appearance.variant === "outline";
  const colorFields: ColorField[] = [
    { key: "fill", label: isOutline ? "Kolor obrysu" : "Tło przycisku" },
    { key: "text", label: "Tekst przycisku" },
  ];
  const colors = { fill, text };

  return (
    <details className={`${panelStyles.section} ${styles.section}`}>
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
          <button type="button" aria-label={`Zmień kolor: ${field.label}, ${colors[field.key]}`} onClick={() => setColorField(field)}>
            <span className={styles.swatch} style={{ backgroundColor: colors[field.key] }} aria-hidden="true" />
            {colors[field.key]}
          </button>
        </div>
      ))}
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
