export const minWidgetWidth = 280;
export const maxWidgetWidth = 1240;
export const compactWidgetBreakpoint = 640;

export const widgetSizes = [
  { value: "full", label: "Pełna szerokość", hint: "100%", width: undefined },
  { value: "column", label: "Kolumna treści", hint: "640 px", width: compactWidgetBreakpoint },
  { value: "sidebar", label: "Pasek boczny", hint: "320 px", width: 320 },
  { value: "custom", label: "Własna szerokość", hint: "dowolna", width: undefined },
] as const;

export type WidgetSize = (typeof widgetSizes)[number]["value"];

export function getWidgetWidth(size: WidgetSize, customWidth: number) {
  return size === "custom"
    ? customWidth
    : widgetSizes.find(({ value }) => value === size)?.width;
}
