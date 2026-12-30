import type { CSSProperties } from "react";

export type CalculatorStyles = CSSProperties & {
  "--dc-color-accent": string;
  "--dc-text-on-accent": string;
  "--dc-color-background": string;
  "--dc-color-card": string;
  "--dc-color-text": string;
  "--dc-color-border": string;

  "--dc-button-fill"?: string;
  "--dc-button-text"?: string;
  "--dc-button-radius"?: string;
  "--dc-button-outline-width"?: string;
  "--dc-field-radius": string;
  "--dc-card-radius": string;
  "--dc-card-padding": string;
  "--dc-card-shadow": string;
  "--dc-card-border-width": string;

  "--dc-font-family"?: string;
  "--dc-text-size"?: string;
  "--dc-heading-size"?: string;
};
