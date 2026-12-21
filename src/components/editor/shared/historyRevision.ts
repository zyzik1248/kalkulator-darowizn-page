import { createContext } from "react";

// A history navigation discards unfinished field input while keeping the open tab and sections.
export const HistoryRevision = createContext(0);
