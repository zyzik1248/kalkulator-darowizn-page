export const previewSteps = [
  { id: 1, label: "Kto przekazuje" },
  { id: 2, label: "Forma rozliczenia" },
  { id: 3, label: "Dochód" },
  { id: 4, label: "Kwota darowizny" },
] as const;

export type PreviewStep = (typeof previewSteps)[number];

export type PreviewState = {
  step: PreviewStep["id"];
  hasExampleData: boolean;
  skippedSteps: PreviewStep["id"][];
};
