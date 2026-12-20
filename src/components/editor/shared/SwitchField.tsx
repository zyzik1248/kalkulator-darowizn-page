import styles from "./SwitchField.module.css";

type Props = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function SwitchField({ label, checked, onChange }: Props) {
  return (
    <label className={styles.switchField}>
      {label}
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  );
}

export default SwitchField;
