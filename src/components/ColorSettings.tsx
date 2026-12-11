import { colorFields } from "../constants/colorFields";
import { colorPalettes } from "../constants/colorPalettes";
import type { ColorSettingsProps } from "../types/colorPalette";

function ColorSettings({ colors, onSelectPalette, onUpdateColor }: ColorSettingsProps) {
  return (
    <>
      <fieldset>
        <legend>Palety kolorów</legend>
        <button type="button" onClick={() => onSelectPalette(colorPalettes.classic)}>
          Klasyka
        </button>
        <button type="button" onClick={() => onSelectPalette(colorPalettes.forest)}>
          Las
        </button>
      </fieldset>

      <fieldset>
        <legend>Kolory kalkulatora</legend>
        {colorFields.map(({ key, label }) => (
          <label key={key}>
            {label}
            <input
              type="color"
              value={colors[key]}
              onChange={(event) => onUpdateColor(key, event.target.value)}
            />
          </label>
        ))}
      </fieldset>
    </>
  );
}

export default ColorSettings;
