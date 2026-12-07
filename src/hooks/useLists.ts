import { useContext } from "react";
import { type ListsContextValue, ListsContext } from "../contexts/ListsContext";

export const useLists = (): ListsContextValue => {
    const context = useContext(ListsContext);
    
    if (!context) {
        throw new Error("useLists must be used within a ListsProvider");
    }
    return context;
};