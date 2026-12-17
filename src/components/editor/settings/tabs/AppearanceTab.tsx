import AppearanceSettingsGroup from "../../../AppearanceSettingsGroup";
import ButtonSettings from "../../../ButtonSettings";
import CardSettings from "../../../CardSettings";
import FieldSettings from "../../../FieldSettings";
import WidgetSizeSettings from "../../../WidgetSizeSettings";
import { defaultAppearance, isDefaultAppearance } from "../../../../constants/editorDraft";
import { getPreviewAppearance } from "../../../../utils/getPreviewAppearance";
import type { SettingsProps } from "../SettingsPanel";

function AppearanceTab({ draft, updateDraft }: SettingsProps) {
  const { widgetSize, customWidth } = draft;
  const { widgetWidth, buttons, buttonFill, buttonText } = getPreviewAppearance(draft);

  return (
    <AppearanceSettingsGroup
      isDefault={isDefaultAppearance(draft)}
      onReset={() => updateDraft(defaultAppearance)}
    >
      <WidgetSizeSettings
        size={widgetSize}
        width={widgetWidth}
        customWidth={customWidth}
        onSelect={(widgetSize) => updateDraft({ widgetSize })}
        onWidthChange={(customWidth) => updateDraft({ customWidth })}
      />
      <ButtonSettings
        appearance={buttons}
        fill={buttonFill}
        text={buttonText}
        onVariantChange={(buttonVariant) => updateDraft({ buttonVariant })}
        onChange={(appearance) => updateDraft((previous) => ({
          buttonStyles: { ...previous.buttonStyles, [appearance.variant]: appearance },
        }))}
      />
      <FieldSettings
        radius={draft.fieldRadius}
        onChange={(fieldRadius) => updateDraft({ fieldRadius })}
      />
      <CardSettings card={draft.card} onChange={(card) => updateDraft({ card })} />
    </AppearanceSettingsGroup>
  );
}

export default AppearanceTab;
