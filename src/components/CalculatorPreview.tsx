import { maxWidgetWidth } from "../constants/widgetSizes";
import { useElementWidth } from "../hooks/useElementWidth";
import CalculatorWidget from "./CalculatorWidget";
import type { PreviewDevice } from "../constants/editorDraft";
import type { Typography } from "../constants/typography";
import type { WidgetSize } from "../constants/widgetSizes";
import type { ButtonAppearance } from "../types/buttonAppearance";
import type { ColorsProps } from "../types/colorPalette";
import styles from "./CalculatorPreview.module.css";

const phoneWidth = 390;
const maxPreviewScale = 0.75;

const previewDevices = [
  { value: "desktop", label: "Komputer" },
  { value: "phone", label: "Telefon" },
] as const;

type PreviewProps = ColorsProps & {
  buttons: ButtonAppearance;
  typography: Typography;
  widgetWidth?: number;
  widgetSize: WidgetSize;
  device: PreviewDevice;
  onDeviceChange: (device: PreviewDevice) => void;
};

function CalculatorPreview({ colors, buttons, typography, widgetWidth, widgetSize, device, onDeviceChange }: PreviewProps) {
  const { ref: slot, width: availableWidth } = useElementWidth();

  const isPhone = device === "phone";
  const pageWidth = isPhone ? phoneWidth : maxWidgetWidth;
  const scale = availableWidth === undefined
    ? undefined
    : Math.min(maxPreviewScale, availableWidth / pageWidth);
  const actualWidth = Math.min(widgetWidth ?? pageWidth, pageWidth);
  const showSidebar = widgetSize === "sidebar" && !isPhone;

  return (
    <section className={styles.previewArea} aria-label="Podgląd kalkulatora" data-device={device}>
      <div className={styles.previewHeading}>
        <span className={styles.previewHeadingLabel}>Podgląd na żywo</span>
        <div className={styles.previewDevices} role="radiogroup" aria-label="Widok podglądu">
          {previewDevices.map(({ value, label }) => (
            <label key={value} className={styles.previewDevice}>
              <input
                type="radio"
                name="preview-device"
                value={value}
                checked={device === value}
                onChange={() => onDeviceChange(value)}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>
      <div className={styles.previewBrowser}>
        <div className={styles.browserBar}>
          <span className={styles.browserDots} aria-hidden="true" />
          <span>{isPhone ? "Podgląd telefonu" : "twoja-strona.pl / wesprzyj-nas"}</span>
          <span className={styles.browserWidth}>{pageWidth} px</span>
        </div>
        <div className={styles.previewCanvas}>
          <div ref={slot}>
            <div
              className={styles.previewViewport}
              style={{ width: availableWidth === undefined ? "100%" : pageWidth, zoom: scale }}
              data-sidebar={showSidebar || undefined}
            >
              {showSidebar && <div className={styles.mockArticle} aria-hidden="true" />}
              <div className={styles.widgetSlot} data-size={widgetSize} style={{ width: actualWidth }}>
                {widgetWidth !== undefined && (
                  <div className={styles.widthMarker}>
                    <span>Kalkulator · {actualWidth} px</span>
                  </div>
                )}
                <CalculatorWidget colors={colors} buttons={buttons} typography={typography} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CalculatorPreview;
