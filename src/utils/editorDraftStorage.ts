import type { EditorDraft } from "../constants/editorDraft";

const databaseName = "donation-calculator-editor";
const storeName = "drafts";
const draftKey = "current";

export function openDraftStorage() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function readEditorDraft(database: IDBDatabase) {
  return new Promise<EditorDraft | undefined>((resolve, reject) => {
    const request = database.transaction(storeName).objectStore(storeName).get(draftKey);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function writeEditorDraft(database: IDBDatabase, draft: EditorDraft) {
  return new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(storeName, "readwrite");
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
    transaction.objectStore(storeName).put(draft, draftKey);
    // Start committing now so a reload does not interrupt an idle transaction.
    transaction.commit?.();
  });
}
