import HeaderSettings from "../../../HeaderSettings";
import type { SettingsProps } from "../SettingsPanel";

function TextsTab({ draft, updateDraft }: SettingsProps) {
  return (
    <HeaderSettings header={draft.header} onChange={(header) => updateDraft({ header })} />
  );
}

export default TextsTab;
