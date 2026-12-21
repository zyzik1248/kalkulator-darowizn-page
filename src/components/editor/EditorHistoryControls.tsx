import styles from "./EditorHistoryControls.module.css";

type Props = {
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
};

export default function EditorHistoryControls({ undo, redo, canUndo, canRedo }: Props) {
  return (
    <div role="group" aria-label="Historia zmian" className={styles.bar}>
      <button type="button" disabled={!canUndo} onClick={undo}>Cofnij</button>
      <button type="button" disabled={!canRedo} onClick={redo}>Ponów</button>
    </div>
  );
}
