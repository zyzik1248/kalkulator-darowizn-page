import { ChevronDown } from "lucide-react";
import { previewScales, type PreviewDevice, type PreviewScale } from "../../../constants/editorDraft";
import styles from "./PreviewScaleSelector.module.css";

type Props = {
  device: PreviewDevice;
  value: PreviewScale;
  fitPercent: number;
  onChange: (scale: PreviewScale) => void;
};

function PreviewScaleSelector({ device, value, fitPercent, onChange }: Props) {
  const options = previewScales[device];
  return (
    <label className={styles.selector}>
      <span aria-hidden="true">{value === "fit" ? fitPercent : value}%</span>
      <ChevronDown size={14} aria-hidden="true" />
      <select
        aria-label="Skala podglądu"
        value={value}
        onChange={(event) => {
          const selected = event.target.value;
          onChange(options.find((percent) => String(percent) === selected) ?? "fit");
        }}
      >
        <option value="fit">Dopasuj ({fitPercent}%)</option>
        {options.map((percent) => (
          <option key={percent} value={percent}>{percent}%</option>
        ))}
      </select>
    </label>
  );
}

export default PreviewScaleSelector;
