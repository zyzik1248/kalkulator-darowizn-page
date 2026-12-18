import { useState } from "react";
import type useEditorDraft from "../../../hooks/useEditorDraft";
import AppearanceTab from "./appearance/AppearanceTab";
import TextsTab from "./texts/TextsTab";
import styles from "./SettingsPanel.module.css";

export type SettingsProps = Pick<ReturnType<typeof useEditorDraft>, "draft" | "updateDraft">;

const tabs = [
  { id: "appearance", label: "Wygląd" },
  { id: "texts", label: "Teksty" },
] as const;

function SettingsPanel(props: SettingsProps) {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]["id"]>("appearance");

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
            onClick={() => setActiveTab(id)}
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
              setActiveTab(next.id);
              document.getElementById(`${next.id}-tab`)?.focus();
            }}
          >
            {label}
          </button>
        ))}
        <button type="button" role="tab" aria-selected="false" disabled>Kwoty</button>
      </div>
      <div role="tabpanel" id="appearance-panel" aria-labelledby="appearance-tab" hidden={activeTab !== "appearance"}>
        <AppearanceTab {...props} />
      </div>
      <div role="tabpanel" id="texts-panel" aria-labelledby="texts-tab" hidden={activeTab !== "texts"}>
        <TextsTab {...props} />
      </div>
    </aside>
  );
}

export default SettingsPanel;
