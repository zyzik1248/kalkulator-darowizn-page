import type { fontUploadMessage } from "./fontUploadMessage";
import styles from "./CustomFontForm.module.css";

type Props = {
  id: string;
  content?: ReturnType<typeof fontUploadMessage>;
};

function FontUploadAlert({ id, content }: Props) {
  return (
    <div id={id} role="alert" className={styles.uploadAlert}>
      {content && (
        <>
          <strong>{content.title}</strong>
          <p>{content.message}</p>
        </>
      )}
    </div>
  );
}

export default FontUploadAlert;
