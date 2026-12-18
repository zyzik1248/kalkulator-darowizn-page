import { useId } from "react";
import type { CardAppearance } from "../../../../constants/editorDraft";
import SwitchField from "../../shared/SwitchField";
import PixelField from "../../shared/PixelField";
import styles from "./CardSettings.module.css";
import panelStyles from "../../shared/Settings.module.css";

type Props = {
  card: CardAppearance;
  onChange: (card: CardAppearance) => void;
};

const switches = [
  { key: "shadow", label: "Cień karty" },
  { key: "border", label: "Obramowanie" },
] as const;

function CardSettings({ card, onChange }: Props) {
  const helpId = useId();

  return (
    <details className={panelStyles.dividedSection}>
      <summary>Karta kalkulatora</summary>
      <div className={panelStyles.sectionContent}>
        <div className={styles.dimensions}>
          <PixelField
            label="Narożniki"
            value={card.radius}
            min={0}
            max={48}
            onChange={(radius) => onChange({ ...card, radius })}
          />
          <PixelField
            label="Odstęp"
            value={card.padding}
            min={0}
            max={48}
            describedBy={helpId}
            onChange={(padding) => onChange({ ...card, padding })}
          />
        </div>
        <p className={panelStyles.help} id={helpId}>
          Na mniejszych ekranach odstęp zmniejszy się automatycznie.
        </p>
        {switches.map(({ key, label }) => (
          <SwitchField
            key={key}
            label={label}
            checked={card[key]}
            onChange={(checked) => onChange({ ...card, [key]: checked })}
          />
        ))}
      </div>
    </details>
  );
}

export default CardSettings;
