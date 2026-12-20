import type { PreviewDevice } from "../../../constants/editorDraft";
import styles from "./PreviewDeviceSelector.module.css";

const previewDevices = [
  { value: "desktop", label: "Komputer" },
  { value: "phone", label: "Telefon" },
] as const;

type Props = {
  device: PreviewDevice;
  onChange: (device: PreviewDevice) => void;
};

function PreviewDeviceSelector({ device, onChange }: Props) {
  return (
    <div className={styles.previewDevices} role="radiogroup" aria-label="Widok podglądu">
      {previewDevices.map(({ value, label }) => (
        <label key={value} className={styles.previewDevice}>
          <input
            type="radio"
            name="preview-device"
            value={value}
            checked={device === value}
            onChange={() => onChange(value)}
          />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}

export default PreviewDeviceSelector;
