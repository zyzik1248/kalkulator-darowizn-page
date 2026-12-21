import { previewScales, type PreviewDevice, type PreviewScale } from "../../../constants/editorDraft";
import { maxWidgetWidth } from "../../../constants/widgetSizes";

const phoneWidth = 390;
const desktopFrameWidth = 942;
const frameInsets = 2 * (12 + 1); // Canvas padding and browser border on both sides.

type PreviewLayoutOptions = {
  device: PreviewDevice;
  savedScale: PreviewScale;
  availableWidth?: number;
  widgetWidth?: number;
};

export function getPreviewLayout({ device, savedScale, availableWidth, widgetWidth }: PreviewLayoutOptions) {
  const isPhone = device === "phone";
  const pageWidth = isPhone ? phoneWidth : maxWidgetWidth;
  // Older drafts may contain a scale no longer offered for this device.
  const scale: PreviewScale = previewScales[device].find((percent) => percent === savedScale) ?? "fit";
  const fitWidth = isPhone ? phoneWidth + frameInsets : desktopFrameWidth;
  const innerWidth = Math.min(availableWidth ?? fitWidth, fitWidth) - frameInsets;
  const fitScale = Math.min(isPhone ? 1 : 0.75, innerWidth / pageWidth);
  const zoom = scale === "fit" ? fitScale : scale / 100;
  const frameWidth = isPhone || scale === 100 ? pageWidth * zoom + frameInsets : desktopFrameWidth;
  const actualWidth = Math.min(widgetWidth ?? pageWidth, pageWidth);

  return { isPhone, scale, zoom, fitPercent: Math.round(fitScale * 100), frameWidth, pageWidth, actualWidth };
}
