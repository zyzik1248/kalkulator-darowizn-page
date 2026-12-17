import { useId, useRef, useState } from "react";
import styles from "./TextField.module.css";

type Props = {
  label: string;
  value: string;
  defaultValue: string;
  limit: number;
  onChange: (text: string) => void;
};

function TextField({ label, value, defaultValue, limit, onChange }: Props) {
  const id = useId();
  const field = useRef<HTMLTextAreaElement>(null);
  const [invalidText, setInvalidText] = useState<string>();
  const text = invalidText ?? value;
  const length = Array.from(text).length;
  const changed = text !== defaultValue;
  const error = validate(text);

  function validate(input: string) {
    if (!input.trim()) return "Uzupełnij to pole.";
    if (Array.from(input).length > limit) return `Skróć tekst do ${limit} znaków.`;
    return "";
  }

  function update(next: string) {
    if (validate(next)) {
      setInvalidText(next);
      return;
    }
    setInvalidText(undefined);
    onChange(next);
  }

  return (
    <div className={styles.field}>
      <div className={styles.heading}>
        <label htmlFor={id}>{label}</label>
        {changed && <span>Zmieniono</span>}
      </div>
      <div className={styles.content} data-text={text}>
        <textarea
          ref={field}
          id={id}
          rows={1}
          required
          value={text}
          aria-invalid={!!error}
          aria-describedby={`${id}-count ${id}-error`}
          onChange={(event) => update(event.target.value)}
        />
      </div>
      <div className={styles.footer}>
        {changed && (
          <button
            type="button"
            aria-label={`Przywróć: ${label}`}
            onClick={() => {
              update(defaultValue);
              field.current?.focus();
            }}
          >
            Przywróć
          </button>
        )}
        <span id={`${id}-count`}>{length}/{limit}</span>
      </div>
      <p className={styles.error} id={`${id}-error`} aria-live="polite">{error}</p>
    </div>
  );
}

export default TextField;
