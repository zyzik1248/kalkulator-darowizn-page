import { useId, useLayoutEffect, useRef } from "react";
import { maxAmountCount, minAmountCount } from "../../../../constants/donationAmounts";
import type { AmountListDraft } from "../../../../types/donationAmounts";
import AmountField from "./AmountField";
import styles from "./AmountList.module.css";
import shared from "../../shared/Settings.module.css";

type Props = {
  list: AmountListDraft;
  onChange: (list: AmountListDraft) => void;
};

function AmountList({ list, onChange }: Props) {
  const { options, selectedId } = list;
  const name = useId();
  const focusId = useRef<number | null>(null);
  const group = useRef<HTMLFieldSetElement>(null);

  useLayoutEffect(() => {
    if (focusId.current === null) return;
    group.current?.querySelector<HTMLInputElement>(`[data-amount-id="${focusId.current}"]`)?.focus();
    focusId.current = null;
  }, [options]);

  function add() {
    const id = Math.max(...options.map((option) => option.id)) + 1;
    focusId.current = id;
    onChange({ ...list, options: [...options, { id, value: "" }] });
  }

  function remove(index: number) {
    const remaining = options.filter((_, position) => position !== index);
    focusId.current = remaining[Math.min(index, remaining.length - 1)].id;
    const selected = options[index].id === selectedId
      ? remaining.reduce((a, b) => (Number(b.value) || Infinity) < (Number(a.value) || Infinity) ? b : a).id
      : selectedId;
    onChange({ options: remaining, selectedId: selected });
  }

  return (
    <fieldset ref={group} className={styles.list} aria-describedby={`${name}-help`}>
      <legend>
        Kwoty do wyboru
        <span aria-live="polite">{options.length} / {maxAmountCount}</span>
      </legend>
      {options.map((option, index) => (
        <AmountField
          key={option.id}
          option={option}
          position={index + 1}
          name={name}
          selected={option.id === selectedId}
          removable={options.length > minAmountCount}
          onSelect={() => onChange({ ...list, selectedId: option.id })}
          onRemove={() => remove(index)}
          onEdit={(value) => onChange({
            ...list,
            options: options.map((item) => item.id === option.id ? { ...item, value } : item),
          })}
        />
      ))}
      <button type="button" className={styles.add} disabled={options.length >= maxAmountCount} onClick={add}>
        + Dodaj kwotę
      </button>
      <p id={`${name}-help`} className={shared.help}>
        Kropka oznacza kwotę zaznaczoną na starcie. Od {minAmountCount} do {maxAmountCount} kwot.
      </p>
    </fieldset>
  );
}

export default AmountList;
