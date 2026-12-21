import { useContext } from "react";
import { HistoryRevision } from "../../shared/historyRevision";
import { defaultHeader, type HeaderText } from "../../../../constants/editorDraft";
import TextField from "./TextField";
import styles from "../../shared/Settings.module.css";

type Props = {
  header: HeaderText;
  onChange: (header: HeaderText) => void;
};

function HeaderSettings({ header, onChange }: Props) {
  const revision = useContext(HistoryRevision);
  return (
    <details className={styles.section} open>
      <summary>Nagłówek</summary>
      <TextField key={`title-${revision}`}
        label="Tytuł"
        value={header.title}
        defaultValue={defaultHeader.title}
        limit={60}
        onChange={(title) => onChange({ ...header, title })}
      />
      <TextField key={`description-${revision}`}
        label="Opis pod tytułem"
        value={header.description}
        defaultValue={defaultHeader.description}
        limit={160}
        onChange={(description) => onChange({ ...header, description })}
      />
    </details>
  );
}

export default HeaderSettings;
