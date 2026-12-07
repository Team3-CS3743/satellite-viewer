import { useCallback, useMemo, useState } from "react";
import { SelectionContext } from "./SelectionContext";



interface Props {
    children: React.ReactNode;
}

function SelectionProvider({children}: Props) {
    const [hoveredId, setHoveredId] = useState<number | null>(null);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const setHovered = useCallback((id: number | null) => setHoveredId(id), []);
    const select = useCallback((id: number | null) => setSelectedId(id), []);

    const value = useMemo(
        ()=>({ hoveredId, selectedId, setHovered, select}), 
        [hoveredId, selectedId, setHovered, select]
    );


    return (
        <SelectionContext.Provider value={value}>
            {children}
        </SelectionContext.Provider>
    );
}

export default SelectionProvider;