import styles from "./CustomFontForm.module.css";

type Props = {
  files: File[];
};

function FontFileList({ files }: Props) {
  if (!files.length) return null;

  const hasVariants = files.length === 2;

  return (
    <div role="status">
      <ul className={styles.fileList}>
        {files.map((file, index) => (
          <li key={index}>
            {hasVariants && (index === 0 ? "Regular · " : "SemiBold · ")}
            {file.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FontFileList;
