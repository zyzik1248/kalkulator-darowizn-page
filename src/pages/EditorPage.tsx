import { useState } from "react";
import CalculatorPreview from "../components/CalculatorPreview";
import ColorSettings from "../components/ColorSettings";
import { colorPalettes } from "../constants/colorPalettes";
import type { ColorPalette } from "../types/colorPalette";
import styles from "./EditorPage.module.css";

function EditorPage() {
  const [colors, setColors] = useState<ColorPalette>(colorPalettes.classic);
  const selectPalette = (palette: ColorPalette) => setColors({ ...palette });
  const updateColor = (key: keyof ColorPalette, value: string) => {
    setColors((previous) => ({ ...previous, [key]: value }));
  };

  return (
    <main className={styles.editorPage}>
      <header className={styles.editorHeading}>
        <h1>Dostosuj wygląd kalkulatora</h1>
        <p>Dopasuj go do swojej strony. Każdą zmianę zobaczysz od razu w podglądzie.</p>
      </header>
      <div className={styles.editorWorkspace}>
        <ColorSettings colors={colors} onSelectPalette={selectPalette} onUpdateColor={updateColor} />
        <section className={styles.previewArea} aria-label="Podgląd kalkulatora">
          <div className={styles.previewHeading}><span>Podgląd na żywo</span><strong>Komputer</strong></div>
          <div className={styles.previewBrowser}>
            <div className={styles.browserBar}>
              <span className={styles.browserDots} aria-hidden="true" />
              <span>twoja-strona.pl / wesprzyj-nas</span>
              <span className={styles.browserWidth}>1240 px</span>
            </div>
            <div className={styles.previewCanvas}><CalculatorPreview colors={colors} /></div>
          </div>
        </section>
      </div>
    </main>
  );
}
export default EditorPage;
