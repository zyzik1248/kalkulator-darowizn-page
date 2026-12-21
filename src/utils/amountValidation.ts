import type { AmountOption } from "../types/donationAmounts";

// The embedded calculator accepts amounts below 100 million zł.
const maxAmount = 99_999_999;

export function amountError(input: string) {
  const value = input.trim();
  if (!value) return "Wpisz kwotę.";
  if (/^-?\d+$/.test(value) && Number(value) <= 0) return "Kwota musi być większa od 0.";
  if (!/^\d+$/.test(value)) return "Wpisz kwotę w pełnych złotych.";
  if (Number(value) > maxAmount) return "Maksymalna kwota to 99 999 999 zł.";
}

export function amountErrors(options: AmountOption[], previous: AmountOption[]) {
  const errors = new Map<number, string>();
  const owners = new Map<number, number>();

  // Prefer the existing row when an earlier row is edited into a duplicate.
  for (const { id, value } of options) {
    const error = amountError(value);
    if (error) {
      errors.set(id, error);
      continue;
    }
    const amount = Number(value);
    const owner = owners.get(amount);
    if (owner !== undefined) {
      const original = previous.some(item => item.id === id && Number(item.value) === amount);
      errors.set(original ? owner : id, "Ta kwota jest już na liście.");
      if (!original) continue;
    }
    owners.set(amount, id);
  }
  return errors;
}

export function sortAmounts(options: AmountOption[]) {
  return [...options].sort((a, b) => Number(a.value) - Number(b.value));
}

export function lowestAmountId(options: AmountOption[]) {
  return sortAmounts(options.filter(option => !amountError(option.value)))[0]?.id ?? options[0].id;
}
