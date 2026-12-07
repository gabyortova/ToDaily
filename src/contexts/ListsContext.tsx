import { createContext } from "react";
import type { ToDoList } from "../types/todoTypes";

export interface ListsContextValue {
    lists: ToDoList[];
    activeLists: ToDoList[];
    addList: (name: string, options?: Partial<Omit<ToDoList, "id" | "name" | "deleted">>) => ToDoList;
    updateList: (id: string, patch: Partial<Omit<ToDoList, "id">>) => void;
    softDeleteList: (id: string) => void;
    restoreList: (id: string) => void;
}

export const ListsContext = createContext<ListsContextValue | undefined>(undefined);
