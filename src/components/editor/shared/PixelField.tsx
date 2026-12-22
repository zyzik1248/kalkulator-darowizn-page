import { useContext, useId } from "react";
import { HistoryRevision } from "./historyRevision";
import { usePixelDraft } from "./pixelDrafts";
import PixelInput from "./PixelInput";
import styles from "./Settings.module.css";

type Props = {
  label: string;
  value?: number;
  min: number;
  max: number;
  disabled?: boolean;
  placeholder?: string;
  help?: string;
  describedBy?: string;
  onChange: (value: number) => void;
};

function PixelField(props: Props) {
  const revision = useContext(HistoryRevision);
  return <PixelFieldContent key={revision} {...props} />;
}

function PixelFieldContent({ label, value, min, max, disabled, placeholder, help, describedBy, onChange }: Props) {
  const id = useId();
  const [draft, setDraft] = usePixelDraft(id);
  const input = disabled || draft === undefined ? String(value ?? "") : draft;
  const ariaDescribedBy  = [
    describedBy,
    help && `${id}-help`,
    `${id}-error`,
  ].filter(Boolean).join(" ");

  function isValid(text: string) {
    return /^\d+$/.test(text.trim()) && Number(text) >= min && Number(text) <= max;
  }

  function update(text: string) {
    const valid = isValid(text);
    setDraft(valid && text === String(Number(text)) ? undefined : text);
    if (valid) onChange(Number(text));
  }

  const showError = !disabled && !isValid(input);

  return (
    <div>
      <label className={styles.label} htmlFor={id}>{label}</label>
      <div className={styles.pixelField}>
        <PixelInput
          id={id}
          draft={input}
          appliedValue={value}
          min={min}
          max={max}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={showError}
          aria-describedby={ariaDescribedBy}
          onDraftChange={update}
        />
        <span aria-hidden="true">px</span>
      </div>
      <p id={`${id}-error`} className={styles.error} aria-live="polite">
        {showError && `Wpisz liczbę całkowitą od ${min} do ${max} px.`}
      </p>
      {help && <p id={`${id}-help`} className={styles.help}>{help}</p>}
    </div>
  );
}

export default PixelField;
