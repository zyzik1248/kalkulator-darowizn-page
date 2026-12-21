import { useContext, useId } from "react";
import { HistoryRevision } from "../../shared/historyRevision";
import type { DonationPeriod } from "../../../../types/donationAmounts";
import type { SettingsProps } from "../SettingsPanel";
import CustomAmountSettings from "./CustomAmountSettings";
import AmountList from "./AmountList";
import segmented from "../../shared/SegmentedControl.module.css";
import styles from "./AmountsTab.module.css";

const periods = [
  { value: "once", label: "Jednorazowo" },
  { value: "monthly", label: "Co miesiąc" },
] as const;

type Props = SettingsProps & {
  period: DonationPeriod;
  setPeriod: (period: DonationPeriod) => void;
};

function AmountsTab({ draft, updateDraft, period, setPeriod }: Props) {
  const revision = useContext(HistoryRevision);
  const name = useId();

  return (
    <>
      <p className={styles.intro}>Osobne kwoty dla wpłaty jednorazowej i miesięcznej.</p>
      <fieldset className={segmented.segments} aria-label="Częstotliwość wpłaty">
        {periods.map(({ value, label }) => (
          <label key={value}>
            <input
              type="radio"
              name={name}
              value={value}
              checked={period === value}
              onChange={() => setPeriod(value)}
            />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      {periods.map(({ value }) => (
        <div key={`${value}-${revision}`} hidden={period !== value}>
          <AmountList
            list={draft.amounts[value]}
            onChange={(list) => updateDraft((previous) => ({
              amounts: { ...previous.amounts, [value]: list },
            }))}
          />
          <CustomAmountSettings
            settings={draft.customAmounts[value]}
            onChange={(settings) => updateDraft((previous) => ({
              customAmounts: { ...previous.customAmounts, [value]: settings },
            }))}
          />
        </div>
      ))}
    </>
  );
}

export default AmountsTab;
