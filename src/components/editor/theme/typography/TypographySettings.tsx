import { useId } from "react";
import PixelField from "../../shared/PixelField";
import FontPicker from "./FontPicker";
import { foundationNamePlaceholder, type Typography } from "../../../../constants/typography";
import type { CustomFontProps } from "./FontPicker";
import panelStyles from "../../shared/Settings.module.css";
import styles from "./TypographySettings.module.css";

type Props = CustomFontProps & {
  typography: Typography;
  onChange: (typography: Typography) => void;
};

const sizeFields = [
  { key: "textSize", label: "Tekst", min: 12, max: 24 },
  { key: "headingSize", label: "Nagłówek", min: 16, max: 48 },
] as const;

function TypographySettings({ typography, onChange, ...customFontProps }: Props) {
  const id = useId();

  return (
    <details className={panelStyles.dividedSection} open>
      <summary className={styles.heading}>Typografia</summary>
      <FontPicker
        font={typography.font}
        onSelect={(font) => onChange({ ...typography, font })}
        {...customFontProps}
      />
      <div className={styles.sizes}>
        {sizeFields.map(({ key, label, min, max }) => (
          <PixelField
            key={key}
            label={label}
            value={typography[key]}
            min={min}
            max={max}
            onChange={(value) => onChange({ ...typography, [key]: value })}
          />
        ))}
      </div>
      <label className={panelStyles.label} htmlFor={id}>Nazwa fundacji</label>
      <input
        className={panelStyles.control}
        id={id}
        value={typography.foundationName}
        placeholder={foundationNamePlaceholder}
        maxLength={80}
        onChange={(event) => onChange({ ...typography, foundationName: event.target.value })}
      />
    </details>
  );
}

export default TypographySettings;
