import { blackOrWhiteText } from "./contrast";
import type { EditorDraft } from "../constants/editorDraft";
import { getWidgetWidth } from "../constants/widgetSizes";

export function getPreviewAppearance(draft: EditorDraft) {
  const { colors, widgetSize, customWidth, buttonVariant, buttonStyles } = draft;
  const widgetWidth = getWidgetWidth(widgetSize, customWidth);
  const buttons = buttonStyles[buttonVariant];
  const buttonFill = buttons.fill ?? colors.accent;
  const buttonText = buttons.text ?? (buttons.variant === "outline" ? buttonFill : blackOrWhiteText(buttonFill));

  return { widgetWidth, buttons, buttonFill, buttonText };
}
