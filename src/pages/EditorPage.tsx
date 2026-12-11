import { useState } from "react";
import CalculatorPreview from "../components/CalculatorPreview";
import ColorSettings from "../components/ColorSettings";
import { colorPalettes } from "../constants/colorPalettes";
import type { ColorPalette } from "../types/colorPalette";

function EditorPage() {
  const [colors, setColors] = useState<ColorPalette>(colorPalettes.classic);

  const selectPalette = (palette: ColorPalette) => {
    setColors({ ...palette });
  };

  const updateColor = (key: keyof ColorPalette, value: string) => {
    setColors((previous) => ({ ...previous, [key]: value }));
  };

  return (
    <>
      <ColorSettings colors={colors} onSelectPalette={selectPalette} onUpdateColor={updateColor} />
      <CalculatorPreview colors={colors} />
    </>
  );
}

export default EditorPage;
