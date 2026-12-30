import type { EditorDraft } from "../constants/editorDraft";
import { fontFamily } from "../constants/typography";
import { getPreviewAppearance } from "./getPreviewAppearance";
import { getWidgetConfig } from "./getWidgetConfig";

const widgetScript = "https://cdn.jsdelivr.net/gh/KlubJagiellonski/kalkulator-darowizn@main/web-component/donation-calculator.iife.js";

function htmlAttribute(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function fontDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(new Blob([file], { type: "font/woff2" }));
  });
}

export async function createEmbedCode(draft: EditorDraft) {
  const { widgetWidth, buttons } = getPreviewAppearance(draft);
  const { attributes, style } = getWidgetConfig({ ...draft, buttons });
  const font = draft.typography.font;
  let fontMarkup = "";
  if (typeof font !== "string") {
    const upload = draft.customFont;
    if (!upload?.files.length || upload.font.family !== font.family) throw new Error("Missing font files");
    const family = `dc-embed-${crypto.randomUUID()}`;
    style["--dc-font-family"] = fontFamily({ ...font, family });
    const rules = await Promise.all(upload.files.map(async (file, index) => {
      const weight = upload.files.length === 1 ? "100 900" : index === 0 ? "400" : "600";
      return `@font-face { font-family: "${family}"; font-weight: ${weight}; font-display: swap; src: url("${await fontDataUrl(file)}") format("woff2"); }`;
    }));
    fontMarkup = `<style>\n${rules.join("\n")}\n</style>\n`;
  } else if (font !== "Schibsted Grotesk") {
    const params = new URLSearchParams({ family: `${font}:wght@${font === "Lato" ? "400;700" : "400..700"}`, display: "swap" });
    fontMarkup = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${htmlAttribute(params.toString())}">\n`;
  }

  const embedAttributes = {
    ...attributes,
    ...(typeof font !== "string" && { "data-editor-font-name": font.name }),
    ...(buttons.variant === "filled" && !buttons.text && { "data-editor-button-text": "auto" }),
    "data-editor-version": "1",
    "data-editor-widget-size": draft.widgetSize,
    "data-editor-custom-width": String(draft.customWidth),
  };
  const lines = Object.entries(embedAttributes).map(([key, value]) => `  ${key}="${htmlAttribute(value)}"`);
  const declarations = ["display: block", "width: 100%"];
  if (widgetWidth !== undefined) declarations.push(`max-width: ${widgetWidth}px`);
  for (const [key, value] of Object.entries(style)) {
    if (value !== undefined) declarations.push(`${key}: ${value}`);
  }
  lines.push(`  style="${htmlAttribute(declarations.join(";\n    "))}"`);
  return `<donation-calculator\n${lines.join("\n")}\n></donation-calculator>\n${fontMarkup}<script defer src="${widgetScript}"></script>`;
}
