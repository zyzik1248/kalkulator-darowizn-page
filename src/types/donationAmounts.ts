export type DonationPeriod = "once" | "monthly";

export type CustomAmountDraft = {
  enabled: boolean;
  minimum: string;
};

export type AmountOption = {
  id: number;
  value: string;
};

export type AmountListDraft = {
  options: AmountOption[];
  selectedId: number;
};

export type DonationAmounts = Record<DonationPeriod, AmountListDraft>;
