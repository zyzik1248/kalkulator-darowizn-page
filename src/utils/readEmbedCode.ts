import { defaultEditorDraft } from "../constants/editorDraft";
import { minAmountCount, maxAmountCount } from "../constants/donationAmounts";
import { presetFonts } from "../constants/typography";
import { minWidgetWidth, maxWidgetWidth, widgetSizes } from "../constants/widgetSizes";
import { amountError } from "./amountValidation";
import { loadCustomFontFaces } from "./customFont";
import { validateFontFiles } from "./fontUploadValidation";

function requireValue(condition: unknown): asserts condition {
  if (!condition) throw new Error("Nie udało się odczytać ustawień. Wklej cały kod osadzenia wygenerowany w edytorze.");
}

function integer(value: number, min: number, max: number) {
  requireValue(Number.isInteger(value) && value >= min && value <= max);
  return value;
}

function readAmounts(data: { options: number[]; selected: number; custom: { minimum: number; enabled: boolean } }) {
  requireValue(Array.isArray(data?.options));
  integer(data.options.length, minAmountCount, maxAmountCount);
  requireValue(new Set(data.options).size === data.options.length && data.options.includes(data.selected));
  const options = data.options.map(value => {
    requireValue(typeof value === "number" && !amountError(String(value)));
    return { id: value, value: String(value) };
  });
  requireValue(typeof data.custom?.enabled === "boolean" && !amountError(String(data.custom.minimum)));
  return {
    list: { selectedId: data.selected, options },
    custom: { enabled: data.custom.enabled, minimum: String(data.custom.minimum) },
  };
}

export async function readEmbedCode(code: string) {
  // Template content stays inert, including scripts, stylesheets and custom elements.
  const template = document.createElement("template");
  template.innerHTML = code;
  const widgets = template.content.querySelectorAll<HTMLElement>("donation-calculator");
  requireValue(widgets.length === 1);
  const el = widgets[0];
  const version = el.dataset.editorVersion;
  if (version && version !== "1") throw new Error("Ta wersja kodu osadzenia nie jest obsługiwana.");
  const draft = structuredClone(defaultEditorDraft);
  const css = (name: string) => el.style.getPropertyValue("--dc-" + name).trim();
  function px(value: string, min: number, max: number) {
    requireValue(/^\d+px$/.test(value));
    return integer(parseInt(value, 10), min, max);
  }
  function color(value: string) {
    requireValue(/^#[a-f\d]{6}$/i.test(value));
    return value;
  }

  if (version) {
    const size = widgetSizes.find(item => item.value === el.dataset.editorWidgetSize);
    requireValue(size);
    draft.widgetSize = size.value;
    draft.customWidth = integer(Number(el.dataset.editorCustomWidth), minWidgetWidth, maxWidgetWidth);
  } else if (el.style.maxWidth) {
    draft.widgetSize = "custom";
    draft.customWidth = px(el.style.maxWidth, minWidgetWidth, maxWidgetWidth);
  }

  const { headerTitle, headerDescription, foundationName, buttonVariant, amounts } = el.dataset;
  requireValue(headerTitle !== undefined && headerDescription !== undefined && amounts);
  draft.header = { title: headerTitle, description: headerDescription };
  draft.typography.foundationName = foundationName ?? "";
  draft.typography.textSize = px(css("text-size"), 12, 24);
  draft.typography.headingSize = px(css("heading-size"), 16, 48);

  for (const key of Object.keys(draft.colors) as (keyof typeof draft.colors)[]) {
    draft.colors[key] = color(css("color-" + key));
  }
  requireValue(buttonVariant === "outline" || buttonVariant === "filled");
  draft.buttonVariant = buttonVariant;
  const button = draft.buttonStyles[buttonVariant];
  button.radius = px(css("button-radius"), 0, 48);
  if (css("button-fill")) button.fill = color(css("button-fill"));
  const autoText = buttonVariant === "filled" && el.dataset.editorButtonText === "auto";
  if (!autoText && css("button-text")) button.text = color(css("button-text"));
  if (css("button-outline-width")) button.outlineWidth = px(css("button-outline-width"), 1, 8);
  draft.fieldRadius = px(css("field-radius"), 0, 48);
  draft.card.radius = px(css("card-radius"), 0, 48);
  draft.card.padding = px(css("card-padding"), 0, 48);
  draft.card.shadow = css("card-shadow") !== "none";
  draft.card.border = px(css("card-border-width"), 0, 1) === 1;
  const parsedAmounts = JSON.parse(amounts);
  for (const period of ["once", "monthly"] as const) {
    const { list, custom } = readAmounts(parsedAmounts[period]);
    draft.amounts[period] = list;
    draft.customAmounts[period] = custom;
  }

  const family = css("font-family").split(",")[0].trim().replace(/^["']|["']$/g, "");
  const preset = presetFonts.find(font => font === family);
  let faces: FontFace[] = [];
  if (preset) {
    draft.typography.font = preset;
  } else {
    requireValue(/^dc-embed-[\w-]+$/.test(family));
    const files: File[] = [];
    for (const style of template.content.querySelectorAll("style")) {
      for (const rule of style.textContent.matchAll(/@font-face\s*\{([^}]+)\}/g)) {
        if (!rule[1].includes(`font-family: "${family}"`)) continue;
        const data = rule[1].match(/url\("data:font\/woff2;base64,([A-Za-z0-9+/=]+)"\)/);
        requireValue(data && files.length < 2);
        const bytes = Uint8Array.from(atob(data[1]), c => c.charCodeAt(0));
        files.push(new File([bytes], `font-${files.length + 1}.woff2`, { type: "font/woff2" }));
      }
    }
    requireValue(files.length && !validateFontFiles(files));
    const font = { name: el.dataset.editorFontName || "Własny font", family };
    faces = await loadCustomFontFaces(files, family);
    draft.customFont = { font, files };
    draft.typography.font = font;
  }
  return { draft, faces };
}
