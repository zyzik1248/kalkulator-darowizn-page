export const MIN_TEXT_CONTRAST = 4.5;

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((index) => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function contrastRatio(first: string, second: string): number {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function textOnAccent(accent: string) {
  if (contrastRatio("#FFFFFF", accent) >= MIN_TEXT_CONTRAST) return "#FFFFFF";
  if (contrastRatio("#1A1B22", accent) >= MIN_TEXT_CONTRAST) return "#1A1B22";
  return "#000000";
}

export function blackOrWhiteText(background: string) {
  return contrastRatio("#FFFFFF", background) >= contrastRatio("#000000", background)
    ? "#FFFFFF"
    : "#000000";
}
