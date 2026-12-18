export type DonationPeriod = "once" | "monthly";

export type AmountOption = {
  id: number;
  value: string;
};

export type AmountListDraft = {
  options: AmountOption[];
  selectedId: number;
};

export type DonationAmounts = Record<DonationPeriod, AmountListDraft>;
