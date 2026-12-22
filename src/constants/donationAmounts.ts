import type { AmountListDraft, DonationAmounts } from "../types/donationAmounts";

export const minAmountCount = 2;
export const maxAmountCount = 6;

function createAmountList(): AmountListDraft {
  return {
    options: [200, 500, 1000, 2500].map((amount) => ({ id: amount, value: String(amount) })),
    selectedId: 500,
  };
}

export const defaultDonationAmounts: DonationAmounts = {
  once: createAmountList(),
  monthly: createAmountList(),
};
