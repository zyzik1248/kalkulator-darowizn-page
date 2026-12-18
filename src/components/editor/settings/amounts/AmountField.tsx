import { X } from "lucide-react";
import type { AmountOption } from "../../../../types/donationAmounts";
import styles from "./AmountList.module.css";
import shared from "../../shared/Settings.module.css";

type Props = {
  option: AmountOption;
  position: number;
  name: string;
  selected: boolean;
  removable: boolean;
  onSelect: () => void;
  onRemove: () => void;
  onEdit: (value: string) => void;
};

function AmountField({ option, position, name, selected, removable, onSelect, onRemove, onEdit }: Props) {
  const label = option.value ? `${option.value} zł` : `pozycja ${position}`;

  return (
    <div className={styles.row}>
      <input
        type="radio"
        name={name}
        aria-label={`Kwota startowa: ${label}`}
        checked={selected}
        onChange={onSelect}
      />
      <div className={shared.pixelField}>
        <input
          type="text"
          inputMode="numeric"
          data-amount-id={option.id}
          aria-label={`Kwota ${position} w złotych`}
          value={option.value}
          onChange={(event) => onEdit(event.target.value)}
        />
        <span aria-hidden="true">zł</span>
      </div>
      <button type="button" aria-label={`Usuń kwotę: ${label}`} disabled={!removable} onClick={onRemove}>
        <X size={15} aria-hidden="true" />
      </button>
    </div>
  );
}

export default AmountField;
