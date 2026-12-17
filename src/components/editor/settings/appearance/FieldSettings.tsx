import PixelField from "../../shared/PixelField";
import styles from "../../shared/Settings.module.css";

type Props = {
  radius: number;
  onChange: (radius: number) => void;
};

function FieldSettings({ radius, onChange }: Props) {
  return (
    <details className={styles.dividedSection}>
      <summary>Pola</summary>
      <div className={styles.sectionContent}>
        <PixelField
          label="Zaokrąglenie pól"
          value={radius}
          min={0}
          max={48}
          onChange={onChange}
        />
      </div>
    </details>
  );
}

export default FieldSettings;
