import { createContext } from "react";

export interface SelectionContextType {
    hoveredId: number | null;
    selectedId: number | null;
    setHovered: (id: number | null) => void;
    select: (id: number | null) => void;
}

export const SelectionContext = createContext<SelectionContextType | null>(null);