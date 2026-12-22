import { useState } from "react";
import type { DonationPeriod } from "../../../types/donationAmounts";
import type useEditorDraft from "../../../hooks/useEditorDraft";
import AmountsTab from "./amounts/AmountsTab";
import AppearanceTab from "./appearance/AppearanceTab";
import TextsTab from "./texts/TextsTab";
import styles from "./SettingsPanel.module.css";

export type SettingsProps = Pick<ReturnType<typeof useEditorDraft>, "draft" | "updateDraft">;

const tabs = [
  { id: "appearance", label: "Wygląd" },
  { id: "texts", label: "Teksty" },
  { id: "amounts", label: "Kwoty" },
] as const;

type SettingsTab = typeof tabs[number]["id"];

type Props = SettingsProps & {
  onOpenAmounts: () => void;
  period: DonationPeriod;
  setPeriod: (period: DonationPeriod) => void;
};

function SettingsPanel({ period, setPeriod, onOpenAmounts, ...props }: Props) {
  const [activeTab, setActiveTab] = useState<SettingsTab>("appearance");

  function selectTab(id: SettingsTab) {
    setActiveTab(id);
    if (id === "amounts") onOpenAmounts();
  }

  return (
    <aside className={styles.elementsPanel} aria-labelledby="calculator-elements">
      <h2 id="calculator-elements" className="sr-only">Ustawienia kalkulatora</h2>
      <div className={styles.tabs} role="tablist" aria-labelledby="calculator-elements">
        {tabs.map(({ id, label }, index) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`${id}-tab`}
            aria-selected={activeTab === id}
            aria-controls={`${id}-panel`}
            tabIndex={activeTab === id ? 0 : -1}
            onClick={() => selectTab(id)}
            onKeyDown={(event) => {
              const targets: Record<string, number> = {
                ArrowLeft: (index + tabs.length - 1) % tabs.length,
                ArrowRight: (index + 1) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              };
              const next = tabs[targets[event.key]];
              if (!next) return;
              event.preventDefault();
              selectTab(next.id);
              document.getElementById(`${next.id}-tab`)?.focus();
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="appearance-panel" aria-labelledby="appearance-tab" hidden={activeTab !== "appearance"}>
        <AppearanceTab {...props} />
      </div>
      <div role="tabpanel" id="texts-panel" aria-labelledby="texts-tab" hidden={activeTab !== "texts"}>
        <TextsTab {...props} />
      </div>
      <div role="tabpanel" id="amounts-panel" aria-labelledby="amounts-tab" hidden={activeTab !== "amounts"}>
        <AmountsTab {...props} period={period} setPeriod={setPeriod} />
      </div>
    </aside>
  );
}

export default SettingsPanel;
