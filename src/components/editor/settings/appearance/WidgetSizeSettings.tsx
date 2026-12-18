import { useId } from "react";
import { compactWidgetBreakpoint, maxWidgetWidth, minWidgetWidth, widgetSizes } from "../../../../constants/widgetSizes";
import PixelField from "../../shared/PixelField";
import panelStyles from "../../shared/Settings.module.css";
import type { WidgetSize } from "../../../../constants/widgetSizes";
import styles from "./WidgetSizeSettings.module.css";

type Props = {
  size: WidgetSize;
  width?: number;
  customWidth: number;
  onSelect: (size: WidgetSize) => void;
  onWidthChange: (width: number) => void;
};

function WidgetSizeSettings({ size, width, customWidth, onSelect, onWidthChange }: Props) {
  const widthId = useId();
  const isCustom = size === "custom";

  return (
    <details className={panelStyles.section} open>
      <summary>Rozmiar widgetu</summary>
      <fieldset className={styles.options}>
        <legend className={panelStyles.label}>Gdzie pokażesz kalkulator?</legend>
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
      <PixelField
        label="Szerokość kalkulatora"
        value={isCustom ? customWidth : width}
        min={minWidgetWidth}
        max={maxWidgetWidth}
        placeholder="Automatyczna"
        disabled={!isCustom}
        help={`Od ${minWidgetWidth} do ${maxWidgetWidth} px. Gdy na stronie będzie mniej miejsca, kalkulator sam się zwęzi. Wysokość dopasowuje się do treści.`}
        onChange={onWidthChange}
      />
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
