import { useState } from "react";
import type { PreviewDevice, PreviewScale } from "../../../constants/editorDraft";
import type { WidgetSize } from "../../../constants/widgetSizes";
import { useElementWidth } from "../../../hooks/useElementWidth";
import CalculatorWidget, { type WidgetProps } from "./CalculatorWidget";
import PreviewDeviceSelector from "./PreviewDeviceSelector";
import PreviewScaleSelector from "./PreviewScaleSelector";
import PreviewStepSelector from "./PreviewStepSelector";
import { getPreviewLayout } from "./previewLayout";
import type { PreviewState } from "./previewSteps";
import styles from "./CalculatorPreview.module.css";

type PreviewProps = WidgetProps & {
  widgetWidth?: number;
  widgetSize: WidgetSize;
  device: PreviewDevice;
  scale: PreviewScale;
  onScaleChange: (scale: PreviewScale) => void;
  onDeviceChange: (device: PreviewDevice) => void;
};

function CalculatorPreview({
  widgetWidth, widgetSize, device, onDeviceChange, scale: savedScale, onScaleChange, ...widget
}: PreviewProps) {
  const [preview, setPreview] = useState<PreviewState>({
    step: 1, hasExampleData: false, skippedSteps: [],
  });
  const { ref: slot, width: availableWidth } = useElementWidth();

  const { isPhone, scale, zoom, fitPercent, frameWidth, pageWidth, actualWidth } = getPreviewLayout({
    device, savedScale, availableWidth, widgetWidth,
  });
  const showSidebar = widgetSize === "sidebar" && !isPhone;

  return (
    <section ref={slot} className={styles.previewArea} aria-label="Podgląd kalkulatora" data-device={device}>
      <div className={styles.previewHeading}>
        <span className={styles.previewHeadingLabel}>Podgląd na żywo</span>
        <div className={styles.previewControls}>
          <PreviewDeviceSelector device={device} onChange={onDeviceChange} />
          <PreviewScaleSelector
            device={device}
            value={scale}
            fitPercent={fitPercent}
            onChange={onScaleChange}
          />
        </div>
      </div>
      <div className={styles.previewBrowser} style={{ maxWidth: frameWidth }}>
        <div className={styles.browserBar}>
          <span className={styles.browserDots} aria-hidden="true" />
          <span>{isPhone ? "Podgląd telefonu" : "twoja-strona.pl / wesprzyj-nas"}</span>
          <span className={styles.browserWidth}>{pageWidth} px</span>
        </div>
        <div className={styles.previewCanvas}>
          <div
            className={styles.previewViewport}
            style={{ width: pageWidth, zoom }}
            data-sidebar={showSidebar || undefined}
          >
            {showSidebar && <div className={styles.mockArticle} aria-hidden="true" />}
            <div className={styles.widgetSlot} style={{ width: actualWidth }}>
              {widgetWidth !== undefined && (
                <div className={styles.widthMarker}>
                  <span>Kalkulator · {actualWidth} px</span>
                </div>
              )}
              <CalculatorWidget {...widget} previewStep={preview.step} onPreviewChange={setPreview} />
            </div>
          </div>
        </div>
      </div>
      <PreviewStepSelector
        preview={preview}
        onSelect={(step) => setPreview((current) => ({ ...current, step }))}
      />
    </section>
  );
}

export default CalculatorPreview;
