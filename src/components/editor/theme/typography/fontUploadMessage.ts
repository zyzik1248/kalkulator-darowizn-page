import { maxFontFileSizeMB } from "../../../../utils/customFont";
import type { FontUploadError } from "../../../../utils/fontUploadValidation";
export function fontUploadMessage(error: FontUploadError) {
  switch (error.kind) {
    case "format":
      return {
        summary: `${error.fileName} · nieobsługiwany format`,
        title: "Nieprawidłowy format",
        message: `Plik ${error.fileName} nie jest fontem WOFF2. Wybierz plik .woff2.`,
      };
    case "size":
      return {
        summary: `${error.fileName} · plik za duży`,
        title: "Plik jest za duży",
        message: `Plik ${error.fileName} przekracza limit ${maxFontFileSizeMB} MB. Wybierz mniejszy plik WOFF2.`,
      };
    case "characters":
      return {
        summary: `${error.fileName} · brak polskich znaków`,
        title: "Brak polskich znaków",
        message: `Plikowi ${error.fileName} brakuje znaków: ${error.missing.join(", ")}. Wybierz plik WOFF2 z polskimi znakami - Latin Extended.`,
      };
    case "count":
      return {
        summary: "Wybrano za dużo plików",
        title: "Za dużo plików",
        message: "Wybierz jeden lub dwa pliki WOFF2.",
      };
    case "unreadable":
      return {
        summary: `${error.fileName} · nie udało się sprawdzić fontu`,
        title: "Nie udało się sprawdzić polskich znaków",
        message: "Spróbuj wybrać plik ponownie.",
      };
  }
}
