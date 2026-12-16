import { useId, useState } from "react";
import { compactWidgetBreakpoint, maxWidgetWidth, minWidgetWidth, widgetSizes } from "../constants/widgetSizes";
import PixelInput from "./PixelInput";
import type { WidgetSize } from "../constants/widgetSizes";
import styles from "./WidgetSizeSettings.module.css";

type Props = {
  size: WidgetSize;
  width?: number;
  customWidth: number;
  onSelect: (size: WidgetSize) => void;
  onWidthChange: (width: number) => void;
};

function parseWidth(draft: string) {
  const width = Number(draft);
  return /^\d+$/.test(draft) && width >= minWidgetWidth && width <= maxWidgetWidth ? width : undefined;
}

function WidgetSizeSettings({ size, width, customWidth, onSelect, onWidthChange }: Props) {
  const [draft, setDraft] = useState(String(customWidth));
  const widthId = useId();
  const isCustom = size === "custom";
  const showError = isCustom && parseWidth(draft) === undefined;

  function updateWidth(nextDraft: string) {
    setDraft(nextDraft);
    const nextWidth = parseWidth(nextDraft);
    if (nextWidth !== undefined) {
      onWidthChange(nextWidth);
    }
  }

  return (
    <details className={styles.section} open>
      <summary>Rozmiar widgetu</summary>
      <fieldset className={styles.options}>
        <legend>Gdzie pokażesz kalkulator?</legend>
        {widgetSizes.map(({ value, label, hint }) => (
          <label key={value} className={styles.option}>
            <input
              type="radio"
              name={`${widthId}-size`}
              checked={size === value}
              onChange={() => onSelect(value)}
            />
            <span>{label}</span>
            <small>{hint}</small>
          </label>
        ))}
      </fieldset>
      <label className={styles.widthLabel} htmlFor={widthId}>Szerokość kalkulatora</label>
      <div className={styles.widthField}>
        <PixelInput
          id={widthId}
          draft={isCustom ? draft : String(width ?? "")}
          appliedValue={isCustom ? customWidth : width}
          min={minWidgetWidth}
          max={maxWidgetWidth}
          placeholder="Automatyczna"
          disabled={!isCustom}
          aria-invalid={showError}
          aria-describedby={`${widthId}-help ${widthId}-error`}
          onDraftChange={updateWidth}
        />
        <span aria-hidden="true">px</span>
      </div>
      <p id={`${widthId}-error`} className={styles.error} aria-live="polite">
        {showError && `Wpisz liczbę całkowitą od ${minWidgetWidth} do ${maxWidgetWidth} px.`}
      </p>
      <p id={`${widthId}-help`} className={styles.help}>
        Od {minWidgetWidth} do {maxWidgetWidth} px. Gdy na stronie będzie mniej miejsca, kalkulator sam się
        zwęzi. Wysokość dopasowuje się do treści.
      </p>
      <div className={styles.compact}>
        <h3>Układ kompaktowy</h3>
        <p>
          Poniżej {compactWidgetBreakpoint} px wynik pojawia się pod pytaniami. Przy większym tekście
          kalkulator może przełączyć się na ten układ także w szerszej kolumnie.
        </p>
      </div>
    </details>
  );
}

export default WidgetSizeSettings;
