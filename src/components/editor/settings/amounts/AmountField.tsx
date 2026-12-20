import type { MouseEvent } from "react";
import { X } from "lucide-react";
import type { AmountOption } from "../../../../types/donationAmounts";
import styles from "./AmountList.module.css";
import shared from "../../shared/Settings.module.css";

type Props = {
  option: AmountOption;
  position: number;
  name: string;
  selected: boolean;
  error?: string;
  onFinish: () => void;
  removable: boolean;
  onSelect: () => void;
  onRemove: () => void;
  onEdit: (value: string) => void;
};

// Prevent amounts from being sorted before the click is handled.
function keepRowInPlace(event: MouseEvent) {
  if (event.button === 0) event.preventDefault();
}

function AmountField({
  option, position, name, selected, removable, error, onSelect, onRemove, onEdit, onFinish,
}: Props) {
  const errorId = `${name}-error-${option.id}`;
  const label = option.value ? `${option.value} zł` : `pozycja ${position}`;

  return (
    <div className={styles.row}>
      <input
        type="radio"
        name={name}
        aria-label={`Kwota startowa: ${label}`}
        checked={selected}
        onMouseDown={keepRowInPlace}
        onClick={(event) => event.currentTarget.focus()}
        onChange={onSelect}
      />
      <div className={shared.pixelField}>
        <input
          type="text"
          inputMode="numeric"
          data-amount-id={option.id}
          aria-label={`Kwota ${position} w złotych`}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          value={option.value}
          onBlur={onFinish}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing) {
              event.preventDefault();
              event.currentTarget.blur();
            }
          }}
          onChange={(event) => onEdit(event.target.value)}
        />
        <span aria-hidden="true">zł</span>
      </div>
      <button
        type="button"
        aria-label={`Usuń kwotę: ${label}`}
        disabled={!removable}
        onMouseDown={keepRowInPlace}
        onClick={onRemove}
      >
        <X size={15} aria-hidden="true" />
      </button>
      {error && <p className={styles.error} id={errorId} role="alert">{error}</p>}
    </div>
  );
}

export default AmountField;
