import { useId, useLayoutEffect, useRef, useState } from "react";
import { maxAmountCount, minAmountCount } from "../../../../constants/donationAmounts";
import type { AmountListDraft } from "../../../../types/donationAmounts";
import { amountErrors, lowestAmountId, sortAmounts } from "../../../../utils/amountValidation";
import AmountField from "./AmountField";
import styles from "./AmountList.module.css";
import shared from "../../shared/Settings.module.css";

type Props = {
  list: AmountListDraft;
  onChange: (list: AmountListDraft) => void;
};

function AmountList({ list, onChange }: Props) {
  const [pending, setPending] = useState<AmountListDraft>();
  const [freshId, setFreshId] = useState<number>();
  const current = pending ?? list;
  const { options, selectedId } = current;
  const errors = amountErrors(options, list.options);
  const name = useId();
  const focusId = useRef<number | null>(null);
  const group = useRef<HTMLFieldSetElement>(null);

  useLayoutEffect(() => {
    if (focusId.current === null) return;
    group.current?.querySelector<HTMLInputElement>(`[data-amount-id="${focusId.current}"]`)?.focus();
    focusId.current = null;
  }, [options]);

  function update(next: AmountListDraft, editing = false) {
    setFreshId(undefined);
    const normalized = next.options.map(option => ({ ...option, value: option.value.trim() }));
    const applied = { ...next, options: normalized };
    if (amountErrors(normalized, list.options).size) {
      setPending(editing ? next : applied);
      return;
    }
    const keepTypedText = editing && next.options.some(option => option.value !== option.value.trim());
    setPending(keepTypedText ? next : undefined);
    onChange(editing ? applied : { ...applied, options: sortAmounts(normalized) });
  }

  function add() {
    const id = Math.max(...options.map((option) => option.id)) + 1;
    focusId.current = id;
    setFreshId(id);
    setPending({ ...current, options: [...options, { id, value: "" }] });
  }

  function remove(index: number) {
    const remaining = options.filter((_, position) => position !== index);
    focusId.current = remaining[Math.min(index, remaining.length - 1)].id;
    const selected = options[index].id === selectedId ? lowestAmountId(remaining) : selectedId;
    update({ options: remaining, selectedId: selected });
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
          error={freshId === option.id ? undefined : errors.get(option.id)}
          removable={options.length > minAmountCount}
          onSelect={() => update({ ...current, selectedId: option.id })}
          onRemove={() => remove(index)}
          onEdit={(value) => update({
            ...current,
            options: options.map((item) => item.id === option.id ? { ...item, value } : item),
          }, true)}
          onFinish={() => update(current)}
        />
      ))}
      <button type="button" className={styles.add} disabled={options.length >= maxAmountCount} onClick={add}>
        + Dodaj kwotę
      </button>
      <p id={`${name}-help`} className={shared.help}>
        Kropka oznacza kwotę zaznaczoną na starcie. Kwoty ułożą się rosnąco. Od {minAmountCount} do {maxAmountCount} kwot.
      </p>
    </fieldset>
  );
}

export default AmountList;
