import { useId, useState } from "react";
import type { CustomAmountDraft } from "../../../../types/donationAmounts";
import { amountError } from "../../../../utils/amountValidation";
import SwitchField from "../../shared/SwitchField";
import shared from "../../shared/Settings.module.css";
import styles from "./AmountsTab.module.css";

type Props = {
  settings: CustomAmountDraft;
  onChange: (settings: CustomAmountDraft) => void;
};

function CustomAmountSettings({ settings, onChange }: Props) {
  const minimumId = useId();
  const [pending, setPending] = useState<string>();
  const minimum = pending ?? settings.minimum;
  const error = amountError(minimum);

  function editMinimum(value: string) {
    if (amountError(value.trim())) {
      setPending(value);
      return;
    }
    setPending(undefined);
    onChange({ ...settings, minimum: value });
  }

  return (
    <div className={styles.customAmount}>
      <SwitchField
        label="Pole „własna kwota”"
        checked={settings.enabled}
        onChange={(enabled) => {
          setPending(undefined);
          onChange({ ...settings, enabled });
        }}
      />
      {settings.enabled && (
        <div className={shared.sectionContent}>
          <label className={shared.label} htmlFor={minimumId}>Najmniejsza własna kwota</label>
          <div className={shared.pixelField}>
            <input
              id={minimumId}
              type="text"
              inputMode="numeric"
              aria-invalid={!!error}
              aria-describedby={error ? `${minimumId}-error` : undefined}
              value={minimum}
              onChange={(event) => editMinimum(event.target.value)}
            />
            <span aria-hidden="true">zł</span>
          </div>
          {error && <p id={`${minimumId}-error`} className={shared.error} role="alert">{error}</p>}
        </div>
      )}
    </div>
  );
}

export default CustomAmountSettings;
