import type { EditorDraft } from "../constants/editorDraft";
import { contrastRatio, MIN_TEXT_CONTRAST, textOnAccent } from "./contrast";
import { getPreviewAppearance } from "./getPreviewAppearance";

type Surface = { color: string; name: string };

function check(label: string, text: string, ...surfaces: [Surface, ...Surface[]]) {
  const worst = surfaces
    .map(surface => ({ ...surface, ratio: contrastRatio(text, surface.color) }))
    .reduce((a, b) => a.ratio <= b.ratio ? a : b);
  const ratio = worst.ratio.toFixed(2).replace(".", ",");
  return {
    label,
    text,
    background: worst.color,
    passes: worst.ratio >= MIN_TEXT_CONTRAST,
    formatted: `${ratio}:1`,
    surfaceName: worst.name,
  };
}

export function getWidgetContrast(draft: EditorDraft) {
  const { colors } = draft;
  const { buttons, buttonText, buttonFill } = getPreviewAppearance(draft);
  const card = { color: colors.card, name: "na tle karty" };
  const result = { color: colors.background, name: "na tle wyniku" };
  const button = buttons.variant === "outline" ? result : { color: buttonFill, name: "na tle przycisku" };
  const accent = { color: colors.accent, name: "na tle akcentu" };

  return [
    check("Tekst przycisku", buttonText, button),
    check("Tekst wybranej opcji", textOnAccent(colors.accent), accent),
    check("Tekst w kolorze akcentu", colors.accent, card, result),
    check("Tekst na karcie", colors.text, card, result),
    check("Tekst pomocniczy", "#5A5D6B", card, result),
  ];
}

export type WidgetContrast = ReturnType<typeof getWidgetContrast>;
